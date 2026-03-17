import React, { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

interface MenuChild {
  label: string
  path: string
  roles: string[]
}

interface MenuItem {
  label: string
  path: string
  icon: string
  roles: string[]
  child?: MenuChild[]
}

const MENU_ITEMS: MenuItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: 'ri-home-5-line', roles: ['umum', 'anggota', 'mitra', 'super_admin', 'admin_kga', 'admin_kwarda'] },
  {
    label: 'Manajemen User',
    path: '#',
    icon: 'ri-team-line',
    roles: ['super_admin', 'admin_kga', 'admin_kwarda'],
    child: [
      { label: 'Anggota', path: '/dashboard/users/anggota', roles: ['super_admin', 'admin_kga', 'admin_kwarda'] },
      { label: 'Umum', path: '/dashboard/users/umum', roles: ['super_admin', 'admin_kga'] },
      { label: 'Mitra', path: '/dashboard/users/mitra', roles: ['super_admin', 'admin_kga'] },
      { label: 'Admin Kwarda', path: '/dashboard/users/kwarda', roles: ['super_admin', 'admin_kga'] },
      { label: 'Admin KGA', path: '/dashboard/users/admin', roles: ['super_admin'] },
    ],
  },
  {
    label: 'Manajemen Transaksi',
    path: '#',
    icon: 'ri-exchange-dollar-line',
    roles: ['admin_kga', 'super_admin', 'admin_kwarda'],
    child: [
      { label: 'Pesanan Anggota', path: '/dashboard/orders/manage', roles: ['admin_kga', 'admin_kwarda', 'super_admin'] },
      { label: 'Pesanan Mitra', path: '/dashboard/orders/mitra', roles: ['admin_kga', 'super_admin'] },
      { label: 'Pesanan Umum', path: '/dashboard/orders/umum', roles: ['admin_kga', 'super_admin'] },
      { label: 'Invoice Mitra', path: '/dashboard/invoice/mitra_to_kga', roles: ['admin_kga', 'super_admin'] },
      { label: 'Invoice Pengguna Umum', path: '/dashboard/invoice/umum_to_kga', roles: ['admin_kga', 'super_admin'] },
      { label: 'Pembayaran ke KGA', path: '/dashboard/invoice/kwarda_to_kga', roles: ['admin_kwarda'] },
      { label: 'Pembayaran Anggota', path: '/dashboard/orders/payment', roles: ['admin_kwarda'] },
      { label: 'Bidding', path: '/dashboard/bidding/manage', roles: ['admin_kga', 'super_admin'] },
      { label: 'Penerimaan Barang', path: '/dashboard/pesanan', roles: ['admin_kga', 'super_admin', 'admin_kwarda'] },
    ],
  },
  {
    label: 'Laporan',
    path: '#',
    icon: 'ri-bar-chart-2-line',
    roles: ['admin_kwarda', 'admin_kga', 'super_admin'],
    child: [
      { label: 'Laporan Penjualan Anggota', path: '/dashboard/laporan/kga-penjualan-anggota', roles: ['admin_kga', 'super_admin'] },
      { label: 'Laporan Penjualan Mitra', path: '/dashboard/laporan/kga-penjualan-mitra', roles: ['admin_kga', 'super_admin'] },
      { label: 'Laporan Pembelian KGA', path: '/dashboard/laporan/pembelian-kga', roles: ['admin_kga', 'super_admin'] },
    ],
  },
  {
    label: 'Manajemen Produk',
    path: '#',
    icon: 'ri-price-tag-3-line',
    roles: ['admin_kwarda', 'admin_kga', 'super_admin'],
    child: [
      { label: 'Produk Anggota', path: '/dashboard/product/anggota', roles: ['admin_kga', 'super_admin'] },
      { label: 'Produk Umum', path: '/dashboard/product/umum', roles: ['admin_kga', 'super_admin'] },
      { label: 'Produk Mitra', path: '/dashboard/product/mitra', roles: ['admin_kga', 'super_admin'] },
      { label: 'Produk Kwarda', path: '/dashboard/product/kwarda', roles: ['admin_kwarda'] },
      { label: 'Laporan Stok Kwarda', path: '/dashboard/product/kwarda-stock-report', roles: ['admin_kwarda'] },
      { label: 'Kategori Produk', path: '/dashboard/taxonomy/product', roles: ['admin_kga', 'super_admin', 'admin_kwarda'] },
      { label: 'Kategori Produk Mitra', path: '/dashboard/taxonomy/product_mitra', roles: ['admin_kga', 'super_admin'] },
    ],
  },
  { label: 'Manajemen Stok', path: '/dashboard/product/manajemen-stok-kga', icon: 'ri-stack-line', roles: ['admin_kga', 'super_admin'] },
  {
    label: 'Informasi',
    path: '#',
    icon: 'ri-information-line',
    roles: ['admin_kga', 'super_admin'],
    child: [
      { label: 'Informasi Publik', path: '/dashboard/post/informasi', roles: ['admin_kga', 'super_admin'] },
      { label: 'Topik Informasi', path: '/dashboard/taxonomy/informasi', roles: ['admin_kga', 'super_admin'] },
    ],
  },
  {
    label: 'Pengaturan',
    path: '#',
    icon: 'ri-settings-3-line',
    roles: ['admin_kga', 'admin_kwarda', 'super_admin'],
    child: [
      { label: 'Data Organisasi', path: '/dashboard/settings/data-organisasi', roles: ['admin_kga', 'admin_kwarda', 'super_admin'] },
      { label: 'Manajemen Kwarda', path: '/dashboard/settings/kwarda', roles: ['admin_kga', 'super_admin'] },
      { label: 'Pengaturan Homepage', path: '/dashboard/settings/home-hero', roles: ['admin_kga', 'super_admin'] },
    ],
  },
  { label: 'Profile', path: '/dashboard/profile', icon: 'ri-user-3-line', roles: ['umum', 'anggota', 'mitra', 'super_admin', 'admin_kga', 'admin_kwarda'] },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [openedGroups, setOpenedGroups] = useState<Record<string, boolean>>({})
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const role = user?.role || ''

  const isPathMatch = (targetPath: string) => {
    if (!targetPath || targetPath === '#') return false
    return location.pathname === targetPath || location.pathname.startsWith(`${targetPath}/`)
  }

  const visibleMenuItems = useMemo(() => {
    return MENU_ITEMS.reduce<MenuItem[]>((acc, item) => {
      if (!item.roles.includes(role)) return acc

      if (!item.child || item.child.length === 0) {
        acc.push(item)
        return acc
      }

      const visibleChild = item.child.filter((child) => child.roles.includes(role))
      if (visibleChild.length > 0) {
        acc.push({ ...item, child: visibleChild })
      }

      return acc
    }, [])
  }, [role])

  useEffect(() => {
    const activeGroups = visibleMenuItems.reduce<Record<string, boolean>>((acc, item) => {
      if (item.child?.some((child) => isPathMatch(child.path))) {
        acc[item.label] = true
      }
      return acc
    }, {})

    setOpenedGroups(activeGroups)
  }, [location.pathname, visibleMenuItems])

  const toggleGroup = (label: string) => {
    setOpenedGroups((prev) => ({ [label]: !prev[label] }))
  }

  const isItemActive = (item: MenuItem) => {
    if (item.path !== '#' && isPathMatch(item.path)) {
      return true
    }
    return Boolean(item.child?.some((child) => isPathMatch(child.path)))
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl transition-all duration-300 flex flex-col overflow-y-auto`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-white/10">
          <Link to="/dashboard" className="flex items-center justify-center gap-2">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center font-bold text-lg ring-1 ring-white/20">
              <i className="ri-shield-star-line" />
            </div>
            {sidebarOpen && <span className="font-bold text-lg">Gerakin</span>}
          </Link>
        </div>

        {/* Menu Items */}
        <nav className="px-2 py-4 space-y-2">
          {visibleMenuItems.map((item) => {
            const active = isItemActive(item)
            const groupOpen = openedGroups[item.label]

            if (item.child && item.child.length > 0) {
              return (
                <div key={item.label} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => toggleGroup(item.label)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    } ${!sidebarOpen && 'px-2 justify-center'}`}
                    title={!sidebarOpen ? item.label : ''}
                  >
                    <i className={`${item.icon} text-lg`} />
                    {sidebarOpen && (
                      <>
                        <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
                        <i className={`ri-arrow-${groupOpen ? 'up' : 'down'}-s-line text-base`} />
                      </>
                    )}
                  </button>

                  {sidebarOpen && groupOpen && (
                    <div className="ml-4 space-y-1 border-l border-white/10 pl-3">
                      {item.child.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={`block rounded-lg px-3 py-2 text-sm transition ${
                            isPathMatch(child.path)
                              ? 'bg-primary-600 text-white'
                              : 'text-white/70 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                } ${!sidebarOpen && 'px-2 justify-center'}`}
                title={!sidebarOpen ? item.label : ''}
              >
                <i className={`${item.icon} text-lg`} />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 space-y-2 mt-2">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full px-4 py-2 text-sm text-white/90 hover:bg-white/10 rounded-lg transition"
          >
            {sidebarOpen ? 'Collapse' : 'Expand'}
          </button>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm bg-red-600 hover:bg-red-700 rounded-lg transition"
          >
            {sidebarOpen ? 'Logout' : 'Out'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white/95 shadow-sm border-b border-slate-200 backdrop-blur">
          <div className="px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">Gerakin Admin</h1>
            {user && (
              <div className="flex items-center gap-4">
                <div className="text-sm">
                  <p className="text-slate-700 font-medium">{user.name || user.email || 'User'}</p>
                  <p className="text-slate-500 text-xs capitalize">{user.role}</p>
                </div>
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                  {(user.name || user.email || 'U').charAt(0).toUpperCase()}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
