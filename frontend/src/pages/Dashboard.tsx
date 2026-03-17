import DashboardLayout from '@/components/DashboardLayout'
import { useAuth } from '@/contexts/AuthContext'
import api from '@/utils/api'
import { useEffect, useMemo, useState } from 'react'

interface ApiMeta {
  total?: number
}

interface ApiListResponse<T> {
  data?: {
    items?: T[]
    meta?: ApiMeta
  }
}

interface OrderItem {
  id: number
  number?: string
  customerName?: string
  total?: number
  statusLabel?: string
  createdAt?: string
}

interface InvoiceItem {
  id: number
  code?: string
  total?: number
  status?: string
  created_at?: string
}

interface StatCard {
  label: string
  value: string
  icon: string
}

interface RecapRow {
  code: string
  detail: string
  status: string
  info: string
}

function prettyRole(role?: string): string {
  if (!role) return 'Pengguna'
  return role.replace('_', ' ').replace(/\b\w/g, (char) => char.toUpperCase())
}

function formatDate(input?: string): string {
  if (!input) return '-'
  const date = new Date(input)
  if (Number.isNaN(date.getTime())) return '-'
  return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatCurrency(amount?: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount || 0)
}

function toRecapRows(lines: string[]): RecapRow[] {
  return lines
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(' • ').map((part) => part.trim())
      return {
        code: parts[0] || '-',
        detail: parts[1] || '-',
        status: parts[2] || '-',
        info: parts[3] || '-',
      }
    })
}

function statusClass(status: string): string {
  const value = status.toLowerCase()
  if (value.includes('paid') || value.includes('selesai') || value.includes('done')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200'
  }
  if (value.includes('unpaid') || value.includes('pending') || value.includes('waiting')) {
    return 'bg-amber-50 text-amber-700 border-amber-200'
  }
  if (value.includes('cancel') || value.includes('tolak') || value.includes('gagal')) {
    return 'bg-red-50 text-red-700 border-red-200'
  }
  return 'bg-slate-50 text-slate-700 border-slate-200'
}

export default function Dashboard() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [helper, setHelper] = useState('Ringkasan cepat pesanan, produk, dan tagihan.')
  const [stats, setStats] = useState<StatCard[]>([])
  const [primaryList, setPrimaryList] = useState<string[]>([])
  const [secondaryList, setSecondaryList] = useState<string[]>([])

  useEffect(() => {
    const loadDashboard = async () => {
      if (!user?.role) return
      setLoading(true)

      try {
        if (['super_admin', 'admin_kga'].includes(user.role)) {
          setHelper('Ringkasan cepat pesanan dan tagihan.')
          const [orders, invKwarda, invMitra] = await Promise.all([
            api.get<ApiListResponse<OrderItem>>('/v1/admin/orders', { params: { page: 1, per_page: 5, group: 'active' } }),
            api.get<ApiListResponse<InvoiceItem>>('/v1/admin/invoice', { params: { type: 'kwarda_to_kga', status: 'unpaid', per_page: 5 } }),
            api.get<ApiListResponse<InvoiceItem>>('/v1/admin/invoice', { params: { type: 'kga_to_mitra', status: 'unpaid', per_page: 5 } }),
          ])

          const orderItems = orders.data?.data?.items || []
          const invAItems = invKwarda.data?.data?.items || []
          const invBItems = invMitra.data?.data?.items || []
          const orderTotal = orders.data?.data?.meta?.total || 0
          const invATotal = invKwarda.data?.data?.meta?.total || invAItems.length
          const invBTotal = invMitra.data?.data?.meta?.total || invBItems.length

          setStats([
            { label: 'Pesanan aktif', value: String(orderTotal), icon: 'ri-shopping-bag-2-line' },
            { label: 'Tagihan kwarda ke KGA', value: String(invATotal), icon: 'ri-bill-line' },
            { label: 'Tagihan KGA ke Mitra', value: String(invBTotal), icon: 'ri-hand-coin-line' },
          ])

          setPrimaryList(
            orderItems.length
              ? orderItems.map((item) => `${item.number || `#${item.id}`} • ${item.customerName || '-'} • ${item.statusLabel || '-'} • ${formatCurrency(item.total)}`)
              : ['Belum ada pesanan aktif.']
          )

          const mergedInvoice = [...invAItems, ...invBItems]
          setSecondaryList(
            mergedInvoice.length
              ? mergedInvoice.slice(0, 6).map((item) => `${item.code || `INV-${item.id}`} • ${String(item.status || '-').toUpperCase()} • ${formatCurrency(item.total)} • ${formatDate(item.created_at)}`)
              : ['Belum ada data tagihan.']
          )
          return
        }

        if (user.role === 'admin_kwarda') {
          setHelper('Pesanan Kwarda terbaru.')
          const [activeOrders, doneOrders] = await Promise.all([
            api.get<ApiListResponse<OrderItem>>('/v1/admin/orders', { params: { page: 1, per_page: 5, group: 'active' } }),
            api.get<ApiListResponse<OrderItem>>('/v1/admin/orders', { params: { page: 1, per_page: 1, group: 'done' } }),
          ])

          const orderItems = activeOrders.data?.data?.items || []
          setStats([
            { label: 'Pesanan aktif', value: String(activeOrders.data?.data?.meta?.total || 0), icon: 'ri-briefcase-2-line' },
            { label: 'Pesanan selesai', value: String(doneOrders.data?.data?.meta?.total || 0), icon: 'ri-check-double-line' },
          ])
          setPrimaryList(
            orderItems.length
              ? orderItems.map((item) => `${item.number || `#${item.id}`} • ${item.customerName || '-'} • ${item.statusLabel || '-'} • ${formatCurrency(item.total)}`)
              : ['Belum ada pesanan aktif.']
          )
          setSecondaryList(['Tidak ada data tambahan.'])
          return
        }

        if (user.role === 'mitra') {
          setHelper('Proyek dan tagihan mitra terbaru.')
          const [invoiceToMitra, invoiceFromMitra] = await Promise.all([
            api.get<ApiListResponse<InvoiceItem>>('/v1/invoice', { params: { type: 'kga_to_mitra', status: 'all', per_page: 5 } }),
            api.get<ApiListResponse<InvoiceItem>>('/v1/invoice', { params: { type: 'mitra_to_kga', status: 'all', per_page: 5 } }),
          ])

          const listA = invoiceToMitra.data?.data?.items || []
          const listB = invoiceFromMitra.data?.data?.items || []

          setStats([
            { label: 'Invoice KGA ke Mitra', value: String(invoiceToMitra.data?.data?.meta?.total || listA.length), icon: 'ri-file-list-2-line' },
            { label: 'Invoice Mitra ke KGA', value: String(invoiceFromMitra.data?.data?.meta?.total || listB.length), icon: 'ri-bill-line' },
          ])
          setPrimaryList(
            listA.length
              ? listA.map((item) => `${item.code || `INV-${item.id}`} • ${String(item.status || '-').toUpperCase()} • ${formatCurrency(item.total)}`)
              : ['Belum ada invoice KGA ke Mitra.']
          )
          setSecondaryList(
            listB.length
              ? listB.map((item) => `${item.code || `INV-${item.id}`} • ${String(item.status || '-').toUpperCase()} • ${formatCurrency(item.total)}`)
              : ['Belum ada invoice Mitra ke KGA.']
          )
          return
        }

        if (user.role === 'anggota') {
          setHelper('Pesanan dan tagihan terbaru.')
          const invoices = await api.get<ApiListResponse<InvoiceItem>>('/v1/invoice', {
            params: { type: 'anggota_to_kwarda', status: 'all', per_page: 5 },
          })
          const items = invoices.data?.data?.items || []
          setStats([{ label: 'Tagihan aktif', value: String(invoices.data?.data?.meta?.total || items.length), icon: 'ri-file-text-line' }])
          setPrimaryList(
            items.length
              ? items.map((item) => `${item.code || `INV-${item.id}`} • ${String(item.status || '-').toUpperCase()} • ${formatCurrency(item.total)}`)
              : ['Belum ada tagihan aktif.']
          )
          setSecondaryList([''])
          return
        }

        if (user.role === 'umum') {
          setHelper('Pesanan umum akan muncul di sini.')
          const invoices = await api.get<ApiListResponse<InvoiceItem>>('/v1/invoice', {
            params: { type: 'umum_to_kga', status: 'all', per_page: 5 },
          })
          const items = invoices.data?.data?.items || []
          setStats([{ label: 'Tagihan umum', value: String(invoices.data?.data?.meta?.total || items.length), icon: 'ri-file-text-line' }])
          setPrimaryList(
            items.length
              ? items.map((item) => `${item.code || `INV-${item.id}`} • ${String(item.status || '-').toUpperCase()} • ${formatCurrency(item.total)}`)
              : ['Belum ada tagihan umum.']
          )
          setSecondaryList([''])
          return
        }

        setStats([{ label: 'Ringkasan', value: '0', icon: 'ri-bar-chart-line' }])
        setPrimaryList(['Belum ada aktivitas terbaru.'])
        setSecondaryList([''])
      } catch (error) {
        setStats([{ label: 'Ringkasan', value: '0', icon: 'ri-error-warning-line' }])
        setPrimaryList(['Gagal memuat data dashboard.'])
        setSecondaryList(['Silakan coba refresh halaman.'])
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [user?.role])

  const statCards = useMemo(() => {
    if (stats.length > 0) return stats
    return [{ label: 'Memuat data', value: '...', icon: 'ri-loader-4-line' }]
  }, [stats])

  const primaryRows = useMemo(() => toRecapRows(primaryList), [primaryList])
  const secondaryRows = useMemo(() => toRecapRows(secondaryList), [secondaryList])

  return (
    <DashboardLayout>
      <section className="space-y-10" data-dashboard-shell>
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/70" data-dash-role>
                Dashboard {prettyRole(user?.role)}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight lg:text-3xl">
                Halo, <span data-dash-name>{user?.name || 'Pengguna'}</span>
              </h2>
              <p className="text-sm text-white/80" data-dash-helper>
                {helper}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <p className="text-white/70">ID Pengguna</p>
                <p className="font-semibold text-white" data-dash-id>{user?.id || '-'}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <p className="text-white/70">Role</p>
                <p className="font-semibold text-white">{prettyRole(user?.role)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">Ringkasan Cepat</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3" data-stat-grid>
            {statCards.map((stat) => (
              <article
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_-16px]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="mt-1 text-3xl font-semibold text-slate-900">{stat.value}</p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-xl text-primary-600">
                    <i className={stat.icon} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_-16px]">
            <h3 className="text-lg font-semibold text-slate-900">Aktivitas Utama</h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200" data-primary-list>
              <div className="grid grid-cols-[1.2fr_1.4fr_1fr_1fr] bg-slate-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <span>Kode</span>
                <span>Detail</span>
                <span>Status</span>
                <span>Nominal</span>
              </div>
              <div className="divide-y divide-slate-200">
                {primaryRows.length > 0 ? (
                  primaryRows.map((row, index) => (
                    <div key={`${row.code}-${index}`} className="grid grid-cols-[1.2fr_1.4fr_1fr_1fr] items-center px-4 py-3 text-sm">
                      <span className="font-medium text-slate-800 truncate">{row.code}</span>
                      <span className="text-slate-600 truncate">{row.detail}</span>
                      <span>
                        <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${statusClass(row.status)}`}>
                          {row.status}
                        </span>
                      </span>
                      <span className="text-slate-700 truncate">{row.info}</span>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-4 text-sm text-slate-500">Belum ada data aktivitas.</div>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_-16px]">
            <h3 className="text-lg font-semibold text-slate-900">Informasi Tambahan</h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200" data-secondary-list>
              <div className="grid grid-cols-[1fr_1fr_1fr_1fr] bg-slate-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <span>Kode</span>
                <span>Status</span>
                <span>Nominal</span>
                <span>Tanggal</span>
              </div>
              <div className="divide-y divide-slate-200">
                {secondaryRows.length > 0 ? (
                  secondaryRows.map((row, index) => (
                    <div key={`${row.code}-${index}`} className="grid grid-cols-[1fr_1fr_1fr_1fr] items-center px-4 py-3 text-sm">
                      <span className="font-medium text-slate-800 truncate">{row.code}</span>
                      <span>
                        <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${statusClass(row.status)}`}>
                          {row.status}
                        </span>
                      </span>
                      <span className="text-slate-700 truncate">{row.detail}</span>
                      <span className="text-slate-600 truncate">{row.info}</span>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-4 text-sm text-slate-500">Belum ada data tambahan.</div>
                )}
              </div>
              {secondaryList.length === 0 && !loading && (
                <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-500">
                  Gunakan menu di sisi kiri untuk masuk ke modul manajemen.
                </div>
              )}
              {loading && (
                <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  Memuat data dashboard...
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </DashboardLayout>
  )
}
