import { useEffect, useMemo, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import api from '@/utils/api'

type ProductType = 'anggota' | 'umum' | 'mitra'

interface Product {
  id: number
  type: ProductType
  name: string
  slug: string
  sku: string
  description: string
  thumbnail: string
  harga_mitra: number
  harga_kga: number
  stok: number
  status: 'draft' | 'publish' | 'pending'
  categories: number[]
  variations?: ProductVariations
  created_by_name?: string
  created_at?: string
}

interface ProductVariationAttribute {
  name: string
  options: ProductVariationOption[]
}

interface ProductVariationOption {
  value: string
  priceAdjustment: number
}

interface ProductVariationVariant {
  combination: Record<string, string>
  price: number
  sku: string
  stock: number
}

interface ProductVariations {
  attributes: ProductVariationAttribute[]
  variants: ProductVariationVariant[]
}

interface ProductListResponse {
  data?: {
    items?: Product[]
    meta?: {
      total?: number
      page?: number
      per_page?: number
      total_pages?: number
    }
  }
  message?: string
}

interface Taxonomy {
  id: number
  name: string
}

interface TaxonomyResponse {
  data?: {
    items?: Taxonomy[]
  }
}

const TYPE_LABEL: Record<ProductType, string> = {
  anggota: 'Produk Anggota',
  umum: 'Produk Umum',
  mitra: 'Produk Mitra',
}

const TYPE_TAXONOMY: Record<ProductType, 'product' | 'product_mitra'> = {
  anggota: 'product',
  umum: 'product',
  mitra: 'product_mitra',
}

const EMPTY_FORM = {
  name: '',
  slug: '',
  sku: '',
  description: '',
  thumbnail: '',
  harga_mitra: 0,
  harga_kga: 0,
  stok: 0,
  status: 'draft' as 'draft' | 'publish' | 'pending',
  created_at: '',
  categories: [] as number[],
  variations: {
    attributes: [] as ProductVariationAttribute[],
    variants: [] as ProductVariationVariant[],
  },
}

function normalizeVariationAttributes(attributes: unknown): ProductVariationAttribute[] {
  if (!Array.isArray(attributes)) return []

  return attributes
    .map((attribute) => {
      if (!attribute || typeof attribute !== 'object') return null

      const name = String((attribute as { name?: unknown }).name || '').trim()
      if (!name) return null

      const optionsRaw: unknown[] = Array.isArray((attribute as { options?: unknown[] }).options)
        ? (attribute as { options?: unknown[] }).options ?? []
        : []

      const options = optionsRaw
        .map((option) => {
          if (typeof option === 'string') {
            const value = option.trim()
            return value ? { value, priceAdjustment: 0 } : null
          }

          if (!option || typeof option !== 'object') return null

          const rawValue = (option as { value?: unknown; label?: unknown }).value ?? (option as { label?: unknown }).label
          const value = String(rawValue || '').trim()
          if (!value) return null

          const rawPrice = (option as { priceAdjustment?: unknown; price_adjustment?: unknown; price?: unknown }).priceAdjustment
            ?? (option as { price_adjustment?: unknown }).price_adjustment
            ?? (option as { price?: unknown }).price

          return {
            value,
            priceAdjustment: Number(rawPrice) || 0,
          }
        })
        .filter((option): option is ProductVariationOption => Boolean(option))

      if (options.length === 0) return null

      return {
        name,
        options,
      }
    })
    .filter((attribute): attribute is ProductVariationAttribute => Boolean(attribute))
}

function normalizeVariationVariants(variants: unknown): ProductVariationVariant[] {
  if (!Array.isArray(variants)) return []

  return variants
    .map((variant) => {
      if (!variant || typeof variant !== 'object') return null

      const combinationRaw: Record<string, unknown> =
        (variant as { combination?: Record<string, unknown> }).combination &&
        typeof (variant as { combination?: Record<string, unknown> }).combination === 'object'
          ? ((variant as { combination?: Record<string, unknown> }).combination ?? {})
          : {}

      const combination = Object.fromEntries(
        Object.entries(combinationRaw)
          .map(([key, value]) => [String(key).trim(), String(value || '').trim()])
          .filter(([key, value]) => key && value)
      )

      if (Object.keys(combination).length === 0) return null

      return {
        combination,
        price: Number((variant as { price?: unknown }).price) || 0,
        sku: String((variant as { sku?: unknown }).sku || ''),
        stock: Number((variant as { stock?: unknown }).stock) || 0,
      }
    })
    .filter((variant): variant is ProductVariationVariant => Boolean(variant))
}

function normalizeVariations(variations: unknown): ProductVariations {
  if (!variations || typeof variations !== 'object') {
    return {
      attributes: [],
      variants: [],
    }
  }

  return {
    attributes: normalizeVariationAttributes((variations as { attributes?: unknown }).attributes),
    variants: normalizeVariationVariants((variations as { variants?: unknown }).variants),
  }
}

function combinationKey(combination: Record<string, string>): string {
  return JSON.stringify(
    Object.keys(combination)
      .sort()
      .map((key) => [key, combination[key]])
  )
}

function buildCombinations(attributes: ProductVariationAttribute[]): Record<string, string>[] {
  const valid = attributes
    .map((attribute) => ({
      name: attribute.name.trim(),
      options: attribute.options
        .map((option) => option.value.trim())
        .filter((option) => option !== ''),
    }))
    .filter((attribute) => attribute.name !== '' && attribute.options.length > 0)

  if (valid.length === 0) return []

  let result: Record<string, string>[] = [{}]
  for (const attribute of valid) {
    const next: Record<string, string>[] = []
    for (const row of result) {
      for (const option of attribute.options) {
        next.push({ ...row, [attribute.name]: option })
      }
    }
    result = next
  }

  return result
}

function hasAttributePriceAdjustments(attributes: ProductVariationAttribute[]): boolean {
  return attributes.some((attribute) =>
    attribute.options.some((option) => Number(option.priceAdjustment || 0) !== 0)
  )
}

function calculateCombinationPrice(
  attributes: ProductVariationAttribute[],
  combination: Record<string, string>
): number {
  return attributes.reduce((total, attribute) => {
    const selectedValue = combination[attribute.name]
    if (!selectedValue) return total

    const matchedOption = attribute.options.find((option) => option.value === selectedValue)
    return total + Number(matchedOption?.priceAdjustment || 0)
  }, 0)
}

function buildVariants(
  attributes: ProductVariationAttribute[],
  existing: ProductVariationVariant[]
): ProductVariationVariant[] {
  const combos = buildCombinations(attributes)
  if (combos.length === 0) return []

  const existingMap = new Map(existing.map((variant) => [combinationKey(variant.combination), variant]))
  const useAttributePricing = hasAttributePriceAdjustments(attributes)

  return combos.map((combination) => {
    const key = combinationKey(combination)
    const prev = existingMap.get(key)
    return {
      combination,
      price: useAttributePricing
        ? calculateCombinationPrice(attributes, combination)
        : Number(prev?.price || 0),
      sku: prev?.sku || '',
      stock: Number(prev?.stock || 0),
    }
  })
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function statusBadgeClass(status: string): string {
  if (status === 'publish') return 'bg-emerald-50 text-emerald-700 border-emerald-200'
  if (status === 'pending') return 'bg-amber-50 text-amber-700 border-amber-200'
  return 'bg-slate-50 text-slate-700 border-slate-200'
}

export default function ProductMasterPage({ type }: { type: ProductType }) {
  const [items, setItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [taxonomies, setTaxonomies] = useState<Taxonomy[]>([])
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [selectedIds, setSelectedIds] = useState<number[]>([])

  const title = TYPE_LABEL[type]
  const taxonomyType = TYPE_TAXONOMY[type]

  const fetchItems = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await api.get<ProductListResponse>(`/v1/product/${type}`, {
        params: { page: 1, per_page: 50, search },
      })
      setItems(response.data?.data?.items || [])
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal memuat daftar produk')
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await api.get<TaxonomyResponse>(`/v1/taxonomy/${taxonomyType}`, {
        params: { per_page: 200 },
      })
      setTaxonomies(response.data?.data?.items || [])
    } catch {
      setTaxonomies([])
    }
  }

  useEffect(() => {
    fetchItems()
    fetchCategories()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, taxonomyType])

  const filteredItems = useMemo(() => {
    if (!search.trim()) return items
    const q = search.toLowerCase()
    return items.filter((item) =>
      [item.name, item.sku, item.slug].join(' ').toLowerCase().includes(q)
    )
  }, [items, search])

  const allChecked = filteredItems.length > 0 && filteredItems.every((item) => selectedIds.includes(item.id))

  const labelType = type === 'mitra' ? 'Mitra' : type === 'umum' ? 'Umum' : 'Anggota'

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

  const startEdit = (item: Product) => {
    const variations = normalizeVariations(item.variations)
    setError('')
    setSuccess('')
    setEditingId(item.id)
    setFormData({
      name: item.name || '',
      slug: item.slug || '',
      sku: item.sku || '',
      description: item.description || '',
      thumbnail: item.thumbnail || '',
      harga_mitra: Number(item.harga_mitra || 0),
      harga_kga: Number(item.harga_kga || 0),
      stok: Number(item.stok || 0),
      status: item.status || 'draft',
      created_at: item.created_at ? item.created_at.split(' ')[0] : '',
      categories: item.categories || [],
      variations,
    })
    setShowForm(true)
  }

  const updateVariationAttributes = (
    updater: (attributes: ProductVariationAttribute[]) => ProductVariationAttribute[]
  ) => {
    setFormData((prev) => {
      const attributes = updater(prev.variations.attributes)
      const variants = buildVariants(attributes, prev.variations.variants)
      return {
        ...prev,
        variations: {
          attributes,
          variants,
        },
      }
    })
  }

  const addVariationAttribute = () => {
    updateVariationAttributes((attributes) => [
      ...attributes,
      { name: '', options: [{ value: '', priceAdjustment: 0 }] },
    ])
  }

  const removeVariationAttribute = (index: number) => {
    updateVariationAttributes((attributes) => attributes.filter((_, idx) => idx !== index))
  }

  const updateVariationAttributeName = (index: number, value: string) => {
    updateVariationAttributes((attributes) =>
      attributes.map((attribute, idx) =>
        idx === index
          ? {
              ...attribute,
              name: value,
            }
          : attribute
      )
    )
  }

  const addVariationOption = (attributeIndex: number) => {
    updateVariationAttributes((attributes) =>
      attributes.map((attribute, idx) =>
        idx === attributeIndex
          ? {
              ...attribute,
              options: [...attribute.options, { value: '', priceAdjustment: 0 }],
            }
          : attribute
      )
    )
  }

  const removeVariationOption = (attributeIndex: number, optionIndex: number) => {
    updateVariationAttributes((attributes) =>
      attributes.map((attribute, idx) =>
        idx === attributeIndex
          ? {
              ...attribute,
              options: attribute.options.filter((_, currentIndex) => currentIndex !== optionIndex),
            }
          : attribute
      )
    )
  }

  const updateVariationOptionValue = (attributeIndex: number, optionIndex: number, value: string) => {
    updateVariationAttributes((attributes) =>
      attributes.map((attribute, idx) =>
        idx === attributeIndex
          ? {
              ...attribute,
              options: attribute.options.map((option, currentIndex) =>
                currentIndex === optionIndex
                  ? {
                      ...option,
                      value,
                    }
                  : option
              ),
            }
          : attribute
      )
    )
  }

  const updateVariationOptionPrice = (attributeIndex: number, optionIndex: number, value: string) => {
    updateVariationAttributes((attributes) =>
      attributes.map((attribute, idx) =>
        idx === attributeIndex
          ? {
              ...attribute,
              options: attribute.options.map((option, currentIndex) =>
                currentIndex === optionIndex
                  ? {
                      ...option,
                      priceAdjustment: Number(value) || 0,
                    }
                  : option
              ),
            }
          : attribute
      )
    )
  }

  const updateVariantField = (index: number, field: 'sku' | 'stock', value: string) => {
    setFormData((prev) => ({
      ...prev,
      variations: {
        ...prev.variations,
        variants: prev.variations.variants.map((variant, idx) => {
          if (idx !== index) return variant
          if (field === 'sku') {
            return { ...variant, sku: value }
          }
          return { ...variant, stock: Number(value) || 0 }
        }),
      },
    }))
  }

  const toggleCategory = (id: number) => {
    setFormData((prev) => {
      const exists = prev.categories.includes(id)
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((value) => value !== id)
          : [...prev.categories, id],
      }
    })
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const payload = {
      ...formData,
      type,
      slug: formData.slug || slugify(formData.name),
      created_at: formData.created_at ? `${formData.created_at} 00:00:00` : undefined,
      variations: formData.variations,
    }

    try {
      setSubmitting(true)
      setError('')
      setSuccess('')

      if (editingId) {
        await api.put(`/v1/product/${type}/${editingId}`, payload)
        setSuccess(`${title} berhasil diperbarui`)
      } else {
        await api.post(`/v1/product/${type}`, payload)
        setSuccess(`${title} berhasil ditambahkan`)
      }

      resetForm()
      await fetchItems()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menyimpan produk')
    } finally {
      setSubmitting(false)
    }
  }

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]))
  }

  const toggleSelectAll = () => {
    if (allChecked) {
      setSelectedIds([])
      return
    }
    setSelectedIds(filteredItems.map((item) => item.id))
  }

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return
    const confirmed = window.confirm(`Hapus ${selectedIds.length} produk terpilih?`)
    if (!confirmed) return

    try {
      setError('')
      setSuccess('')
      for (const id of selectedIds) {
        await api.delete(`/v1/product/${type}/${id}`)
      }
      setSelectedIds([])
      setSuccess(`${selectedIds.length} produk berhasil dihapus`)
      await fetchItems()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menghapus produk terpilih')
    }
  }

  const handleDelete = async (item: Product) => {
    const confirmed = window.confirm(`Hapus produk "${item.name}"?`)
    if (!confirmed) return

    try {
      setDeletingId(item.id)
      setError('')
      setSuccess('')
      await api.delete(`/v1/product/${type}/${item.id}`)
      setSuccess('Produk berhasil dihapus')
      await fetchItems()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menghapus produk')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <header className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Produk {labelType}</p>
              <h1 className="text-2xl font-semibold text-slate-900">Kelola katalog {labelType}</h1>
            </div>
            <button
              onClick={() => (showForm ? resetForm() : startCreate())}
              className="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              <i className={`ri-${showForm ? 'close' : 'add'}-line`} />
              {showForm ? 'Tutup Form' : `New Product ${labelType}`}
            </button>
          </div>
        </header>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg">
            {success}
          </div>
        )}

        {showForm && (
          <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1.7fr,1fr]">
            <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-slate-900">Informasi utama</h2>
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-2">Nama produk</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      name: event.target.value,
                      slug: slugify(event.target.value),
                    }))
                  }
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-2">Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(event) => setFormData((prev) => ({ ...prev, slug: slugify(event.target.value) }))}
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
              </div>

              <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">SKU</label>
                    <input
                      type="text"
                      value={formData.sku}
                      onChange={(event) => setFormData((prev) => ({ ...prev, sku: event.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    />
                  </div>

                  {type !== 'umum' && (
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Harga Mitra</label>
                      <input
                        type="number"
                        min={0}
                        value={formData.harga_mitra}
                        onChange={(event) => setFormData((prev) => ({ ...prev, harga_mitra: Number(event.target.value) || 0 }))}
                        className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      />
                    </div>
                  )}

                  {(type === 'umum' || type === 'mitra') && (
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Stok</label>
                      <input
                        type="number"
                        min={0}
                        value={formData.stok}
                        onChange={(event) => setFormData((prev) => ({ ...prev, stok: Number(event.target.value) || 0 }))}
                        className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      />
                    </div>
                  )}

                  {type !== 'mitra' && (
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Harga KGA</label>
                      <input
                        type="number"
                        min={0}
                        value={formData.harga_kga}
                        onChange={(event) => setFormData((prev) => ({ ...prev, harga_kga: Number(event.target.value) || 0 }))}
                        className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-2">Deskripsi</label>
                <textarea
                  rows={6}
                  value={formData.description}
                  onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
              </div>

              <div className="space-y-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-800">Variasi Produk</h3>
                  <button
                    type="button"
                    onClick={addVariationAttribute}
                    className="rounded-xl border border-primary-200 px-3 py-1 text-xs font-semibold text-primary-700 transition hover:border-primary-300"
                  >
                    Tambah Atribut
                  </button>
                </div>

                {formData.variations.attributes.length === 0 && (
                  <p className="text-xs text-slate-500">
                    Tambahkan atribut seperti Warna, Ukuran lalu isi opsi dipisah koma.
                  </p>
                )}

                <div className="space-y-3">
                  {formData.variations.attributes.map((attribute, index) => (
                    <div key={index} className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                      <div className="grid gap-2 md:grid-cols-[1fr,auto]">
                        <input
                          type="text"
                          value={attribute.name}
                          onChange={(event) => updateVariationAttributeName(index, event.target.value)}
                          placeholder="Nama atribut (contoh: Warna)"
                          className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => addVariationOption(index)}
                            className="rounded-2xl border border-primary-200 px-3 py-2 text-xs font-semibold text-primary-700 transition hover:border-primary-300"
                          >
                            Tambah Opsi
                          </button>
                          <button
                            type="button"
                            onClick={() => removeVariationAttribute(index)}
                            className="rounded-2xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-300"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-3">
                        <div className="grid gap-3 md:grid-cols-[1.3fr,0.7fr,auto] px-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                          <span>Opsi Variasi</span>
                          <span>Harga Tambahan</span>
                          <span>Aksi</span>
                        </div>
                        {attribute.options.length === 0 && (
                          <p className="px-1 text-xs text-slate-500">
                            Belum ada opsi. Tambahkan opsi untuk atribut ini beserta harga tambahannya.
                          </p>
                        )}
                        {attribute.options.map((option, optionIndex) => (
                          <div
                            key={`${attribute.name || 'attribute'}-${optionIndex}`}
                            className="grid gap-3 md:grid-cols-[1.3fr,0.7fr,auto]"
                          >
                            <input
                              type="text"
                              value={option.value}
                              onChange={(event) =>
                                updateVariationOptionValue(index, optionIndex, event.target.value)
                              }
                              placeholder="Nama opsi, contoh: Merah"
                              className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                            />
                            <input
                              type="number"
                              value={option.priceAdjustment}
                              onChange={(event) =>
                                updateVariationOptionPrice(index, optionIndex, event.target.value)
                              }
                              placeholder="0"
                              className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeVariationOption(index, optionIndex)}
                              className="rounded-2xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-300"
                            >
                              Hapus
                            </button>
                          </div>
                        ))}
                        <p className="px-1 text-xs font-medium text-slate-500">
                          Harga tambahan per opsi akan ditambahkan ke harga utama produk.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {formData.variations.variants.length > 0 && (
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Kombinasi</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Tambahan Harga</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">SKU</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Stok</th>
                        </tr>
                      </thead>
                      <tbody>
                        {formData.variations.variants.map((variant, index) => (
                          <tr key={combinationKey(variant.combination)} className="border-t border-slate-100">
                            <td className="px-3 py-2 text-slate-700">
                              {Object.entries(variant.combination)
                                .map(([key, value]) => `${key}: ${value}`)
                                .join(' | ')}
                            </td>
                            <td className="px-3 py-2 text-slate-700">
                              +{Number(variant.price || 0).toLocaleString('id-ID')}
                            </td>
                            <td className="px-3 py-2">
                              <input
                                type="text"
                                value={variant.sku}
                                onChange={(event) => updateVariantField(index, 'sku', event.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-2 py-1 text-sm text-slate-700 focus:border-primary-300 focus:outline-none"
                              />
                            </td>
                            <td className="px-3 py-2">
                              <input
                                type="number"
                                min={0}
                                value={variant.stock}
                                onChange={(event) => updateVariantField(index, 'stock', event.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-2 py-1 text-sm text-slate-700 focus:border-primary-300 focus:outline-none"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {formData.variations.variants.length > 0 && (
                  <p className="text-xs text-slate-500">
                    Tambahan harga kombinasi dihitung otomatis dari seluruh opsi yang dipilih pada kombinasi tersebut.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 space-y-3">
                <h2 className="text-sm font-semibold text-slate-800">Publish</h2>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(event) =>
                      setFormData((prev) => ({
                        ...prev,
                        status: event.target.value as 'draft' | 'publish' | 'pending',
                      }))
                    }
                    className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  >
                    <option value="draft">Draft</option>
                    <option value="publish">Publish</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Tanggal terbit</label>
                  <input
                    type="date"
                    value={formData.created_at}
                    onChange={(event) => setFormData((prev) => ({ ...prev, created_at: event.target.value }))}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500 disabled:opacity-60"
                >
                  {submitting ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                >
                  Batal
                </button>
              </div>

              <div className="rounded-2xl border border-slate-100 p-4 space-y-3">
                <h2 className="text-sm font-semibold text-slate-800">Product Category</h2>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {taxonomies.length === 0 && <p className="text-xs text-slate-500">Tidak ada kategori.</p>}
                  {taxonomies.map((term) => (
                    <label key={term.id} className="flex items-center gap-2 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        checked={formData.categories.includes(term.id)}
                        onChange={() => toggleCategory(term.id)}
                        className="h-4 w-4 rounded border border-slate-300 text-primary-600"
                      />
                      <span>{term.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 p-4 space-y-3">
                <h2 className="text-sm font-semibold text-slate-800">Thumbnail</h2>
                <div className="h-40 w-full rounded-2xl border border-dashed border-slate-200 bg-slate-50 overflow-hidden">
                  {formData.thumbnail ? (
                    <img src={formData.thumbnail} alt="Thumbnail" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center text-xs text-slate-400">
                      <i className="ri-image-line text-2xl" />
                      <p>Belum ada thumbnail</p>
                    </div>
                  )}
                </div>
                <input
                  type="text"
                  value={formData.thumbnail}
                  onChange={(event) => setFormData((prev) => ({ ...prev, thumbnail: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="Tempel URL thumbnail"
                />
              </div>
            </div>
          </form>
        )}

        {!showForm && (
          <>
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-1 flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Cari nama produk..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
                <button
                  type="button"
                  onClick={fetchItems}
                  className="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
                >
                  Cari
                </button>
                  <button
                    type="button"
                    onClick={handleDeleteSelected}
                    disabled={selectedIds.length === 0}
                    className="rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-300 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Delete Selected
                  </button>
                </div>
                <div className="text-xs text-slate-500">
                  {filteredItems.length} items
                </div>
              </div>
            </div>

            {loading ? (
              <div className="bg-white rounded-lg border border-slate-200 py-10 text-center text-slate-600">Loading produk...</div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="px-3 py-2">
                        <input
                          type="checkbox"
                          checked={allChecked}
                          onChange={toggleSelectAll}
                          className="h-4 w-4 rounded border border-slate-200 text-primary-600"
                        />
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Nama produk</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 hidden lg:table-cell">Created by</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 hidden lg:table-cell">Harga</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-3 py-6 text-center text-sm text-slate-500">
                          Belum ada data {title.toLowerCase()}.
                        </td>
                      </tr>
                    ) : (
                      filteredItems.map((item) => (
                        <tr key={item.id} className="border-t border-slate-100">
                          <td className="px-3 py-3">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(item.id)}
                              onChange={() => toggleSelect(item.id)}
                              className="h-4 w-4 rounded border border-slate-200 text-primary-600"
                            />
                          </td>
                          <td className="px-3 py-3 align-top">
                            <p className="font-medium text-slate-800">{item.name}</p>
                            <p className="text-xs text-slate-500 mt-1">/{item.slug}</p>
                            <span className={`mt-2 inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${statusBadgeClass(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-xs text-slate-500 hidden lg:table-cell">
                            {item.created_by_name || '-'}
                          </td>
                          <td className="px-3 py-3 text-xs text-slate-500 hidden lg:table-cell">
                            <div>Mitra: {Number(item.harga_mitra || 0).toLocaleString('id-ID')}</div>
                            <div>KGA: {Number(item.harga_kga || 0).toLocaleString('id-ID')}</div>
                            {(type === 'mitra' || type === 'umum') && <div>Stok: {item.stok}</div>}
                          </td>
                          <td className="px-3 py-3 flex flex-wrap gap-2">
                            <button
                              onClick={() => startEdit(item)}
                              className="inline-flex items-center justify-center rounded-full border border-primary-100 px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-200 hover:text-primary-500"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(item)}
                              disabled={deletingId === item.id}
                              className="inline-flex items-center justify-center rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:text-red-500 disabled:opacity-60"
                            >
                              {deletingId === item.id ? 'Menghapus...' : 'Hapus'}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  )
}
