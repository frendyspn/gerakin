import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import api from '@/utils/api'

type TaxonomyKey = 'product' | 'product_mitra'

interface Taxonomy {
  id: number
  name: string
  slug: string
  description: string
  parent?: number
  count?: number
}

interface TaxonomyResponse {
  data?: {
    items?: Taxonomy[]
  }
  message?: string
}

const EMPTY_FORM = { name: '', slug: '', description: '' }

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export default function TaxonomyProductPage({
  taxonomy,
  title,
}: {
  taxonomy: TaxonomyKey
  title: string
}) {
  const [taxonomies, setTaxonomies] = useState<Taxonomy[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Taxonomy | null>(null)
  const [formData, setFormData] = useState(EMPTY_FORM)

  useEffect(() => {
    fetchTaxonomies()
  }, [taxonomy])

  const fetchTaxonomies = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await api.get<TaxonomyResponse>(`/v1/taxonomy/${taxonomy}`, {
        params: { per_page: 200 },
      })
      setTaxonomies(response.data?.data?.items || [])
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal memuat taxonomy')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData(EMPTY_FORM)
    setEditingId(null)
    setShowForm(false)
  }

  const startCreate = () => {
    setError('')
    setSuccess('')
    setEditingId(null)
    setFormData(EMPTY_FORM)
    setShowForm(true)
  }

  const startEdit = (taxonomy: Taxonomy) => {
    setError('')
    setSuccess('')
    setEditingId(taxonomy.id)
    setFormData({
      name: taxonomy.name,
      slug: taxonomy.slug,
      description: taxonomy.description || '',
    })
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      ...formData,
      parent: 0,
      slug: formData.slug || slugify(formData.name),
    }

    try {
      setSubmitting(true)
      setError('')
      setSuccess('')

      if (editingId) {
        await api.put(`/v1/taxonomy/${taxonomy}/${editingId}`, payload)
        setSuccess('Kategori berhasil diperbarui')
      } else {
        await api.post(`/v1/taxonomy/${taxonomy}`, payload)
        setSuccess('Kategori berhasil ditambahkan')
      }

      resetForm()
      await fetchTaxonomies()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menyimpan taxonomy')
    } finally {
      setSubmitting(false)
    }
  }

  const confirmDelete = (taxonomy: Taxonomy) => {
    setDeleteTarget(taxonomy)
  }

  const handleDelete = async () => {
    if (!deleteTarget) return

    try {
      setDeletingId(deleteTarget.id)
      setError('')
      setSuccess('')
      await api.delete(`/v1/taxonomy/${taxonomy}/${deleteTarget.id}`)
      setSuccess('Kategori berhasil dihapus')
      setDeleteTarget(null)
      await fetchTaxonomies()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menghapus taxonomy')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <button
            onClick={() => (showForm ? resetForm() : startCreate())}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition"
          >
            {showForm ? 'Tutup Form' : 'Tambah Kategori'}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded">
            {success}
          </div>
        )}

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    name: e.target.value,
                    slug: slugify(e.target.value),
                  }))
                }
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: slugify(e.target.value) })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                rows={4}
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white px-6 py-2 rounded-lg transition"
              >
                {submitting ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah Kategori'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2 rounded-lg transition"
              >
                Batal
              </button>
            </div>
          </form>
        )}

        {!showForm &&
          (loading ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Memuat taxonomy...</p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Nama</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Slug</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Deskripsi</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {taxonomies.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        Belum ada kategori
                      </td>
                    </tr>
                  ) : (
                    taxonomies.map((tax) => (
                      <tr key={tax.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-3 text-sm text-gray-800">{tax.name}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">{tax.slug}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">{tax.description}</td>
                        <td className="px-6 py-3 text-sm">
                          <button
                            onClick={() => startEdit(tax)}
                            className="text-primary-600 hover:text-primary-700 mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => confirmDelete(tax)}
                            disabled={deletingId === tax.id}
                            className="text-red-600 hover:text-red-700 disabled:opacity-60"
                          >
                            {deletingId === tax.id ? 'Menghapus...' : 'Hapus'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ))}

        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <i className="ri-delete-bin-6-line text-lg" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900">Hapus kategori</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Kategori <span className="font-medium text-slate-800">{deleteTarget.name}</span> akan dihapus permanen.
                    Tindakan ini tidak bisa dibatalkan.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  disabled={deletingId === deleteTarget.id}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deletingId === deleteTarget.id}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
                >
                  {deletingId === deleteTarget.id ? 'Menghapus...' : 'Ya, Hapus'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
