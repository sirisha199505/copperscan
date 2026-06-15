import axios from 'axios'

// In dev, requests go to relative URLs and Vite proxies them to the backend.
// For a production build, set VITE_API_URL to the deployed API origin.
const baseURL = import.meta.env.VITE_API_URL || ''

const http = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

// The Roda boilerplate wraps every JSON payload under a `data` key and
// responds with { status: 'success' | 'error', data: ... }. These helpers
// keep that convention in one place so components stay clean.

function unwrap(response) {
  const body = response?.data
  if (body && body.status === 'error') {
    const message = formatError(body.data)
    const err = new Error(message)
    err.fields = typeof body.data === 'object' ? body.data : null
    throw err
  }
  return body
}

function formatError(data) {
  if (!data) return 'Something went wrong. Please try again.'
  if (typeof data === 'string') return data
  if (typeof data === 'object') {
    const first = Object.values(data)[0]
    return Array.isArray(first) ? first[0] : String(first)
  }
  return 'Something went wrong. Please try again.'
}

function toMessage(error) {
  if (error.response?.data?.data) return formatError(error.response.data.data)
  if (error.response?.status === 404) return 'Not found.'
  if (error.message === 'Network Error') return 'Cannot reach the server. Is the backend running?'
  return error.message || 'Unexpected error.'
}

export const api = {
  // POST a JSON payload (auto-wrapped under `data`).
  async post(path, payload = {}) {
    try {
      const res = await http.post(path, { data: payload })
      return unwrap(res)
    } catch (error) {
      throw new Error(toMessage(error), { cause: error })
    }
  },

  async get(path) {
    try {
      const res = await http.get(path)
      return unwrap(res)
    } catch (error) {
      throw new Error(toMessage(error), { cause: error })
    }
  },

  async del(path) {
    try {
      const res = await http.delete(path)
      return unwrap(res)
    } catch (error) {
      throw new Error(toMessage(error), { cause: error })
    }
  },

  // Multipart image upload — returns { image_url }.
  async uploadImage(file) {
    const form = new FormData()
    form.append('image', file)
    try {
      const res = await http.post('/api/upload', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return unwrap(res)
    } catch (error) {
      throw new Error(toMessage(error), { cause: error })
    }
  },
}

// Build a renderable URL for an image path returned by the backend.
export function imageSrc(url) {
  if (!url) return ''
  if (url.startsWith('http') || url.startsWith('blob:') || url.startsWith('data:')) return url
  return `${baseURL}${url}`
}
