const API_BASE = import.meta.env.VITE_API_URL || '/api'

export function getToken() {
  return localStorage.getItem('ivoire_code_access')
}

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  if (!(options.body instanceof FormData) && options.body !== undefined) headers['Content-Type'] = 'application/json'
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (response.status === 204) return null
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const detail = data.detail || data.non_field_errors?.[0] ||
      Object.entries(data).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`).join(' · ')
    throw new Error(detail || 'Une erreur est survenue.')
  }
  return data
}

export const api = {
  products: () => request('/products/'),
  login: credentials => request('/auth/token/', { method: 'POST', body: JSON.stringify(credentials) }),
  createProduct: form => request('/products/', { method: 'POST', body: form }),
  updateProduct: (id, form) => request(`/products/${id}/`, { method: 'PATCH', body: form }),
  deleteProduct: id => request(`/products/${id}/`, { method: 'DELETE' })
}

export function productToFormData(product) {
  const data = new FormData()
  data.append('name', product.name)
  data.append('category', product.category)
  data.append('price', String(product.price))
  if (product.oldPrice) data.append('old_price', String(product.oldPrice))
  if (product.description) data.append('description', product.description)
  if (product.tag) data.append('tag', product.tag)
  if (product.image?.startsWith('data:')) {
    const [meta, encoded] = product.image.split(',')
    const mime = meta.match(/data:(.*?);base64/)?.[1] || 'image/jpeg'
    const binary = atob(encoded)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
    const extension = mime.split('/')[1]?.replace('jpeg', 'jpg') || 'jpg'
    data.append('image_file', new Blob([bytes], { type: mime }), `produit-${Date.now()}.${extension}`)
  } else if (product.image) {
    data.append('image_url', product.image)
  }
  return data
}
