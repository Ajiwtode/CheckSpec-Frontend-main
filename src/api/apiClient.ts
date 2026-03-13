import axios from 'axios'
import { AuthService } from '../features/auth/services/authApi'
import { UNSAFE_createBrowserHistory } from 'react-router-dom'
import { showToast } from '../utils/toastr/ToastNotification'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL,
  headers: { 'Content-Type': 'application/json' }
})

// Create a history object for navigation outside React components  
export const history = UNSAFE_createBrowserHistory()

// ------------------------------------------------------------------
// 🔹 LOADER HANDLER — setup once
let activeRequests = 0

export const setupInterceptors = (setLoading: (val: boolean) => void) => {
  apiClient.interceptors.request.use(
    config => {
      if (!config.url?.includes('api/chatbot/')) {
        activeRequests += 1
        if (activeRequests === 1) {
          setLoading(true)
        }
      }
      return config
    },
    error => {
      activeRequests = Math.max(activeRequests - 1, 0)
      if (activeRequests === 0) {
        setLoading(false)
      }
      return Promise.reject(error)
    }
  )

  apiClient.interceptors.response.use(
    response => {
      if (!response.config.url?.includes('api/chatbot/')) {
        activeRequests = Math.max(activeRequests - 1, 0)
        if (activeRequests === 0) {
          setLoading(false)
        }
      }
      return response
    },
    error => {
      if (!error.config?.url?.includes('api/chatbot/')) {
        activeRequests = Math.max(activeRequests - 1, 0)
        if (activeRequests === 0) {
          setLoading(false)
        }
      }
      return Promise.reject(error)
    }
  )
}
// ------------------------------------------------------------------
// 🔹 AUTH TOKEN ATTACHER
// ------------------------------------------------------------------
// 🔹 BLOCK API CALLS WHEN LOGGING OUT OR NO TOKEN AVAILABLE

// Public routes that do NOT require token
const publicPaths = [
  'api/auth/login',
  'api/auth/register/',
  'api/auth/forgot-password/',
  'api/auth/reset-password/',
  'api/admin-roles/',
  'api/get-defetc-report/',
  'api/share/validate/',
  'api/actions/public/'
]

apiClient.interceptors.request.use(
  config => {
    const url = config.url || ''
    console.log("url===============>",url)

    // 1️⃣ Allow public routes (login, register, forgot, reset)
    const isPublic = publicPaths.some(path => url.includes(path))
    if (isPublic) {
      return config // 🚀 allow without token
    }

    // 2️⃣ Stop API calls during logout
    if (isLoggingOut) {
      console.warn('Blocking request because logout is in progress')
      return Promise.reject({ message: 'Logout in progress' })
    }

    // 3️⃣ Block requests if token is missing
    const token = localStorage.getItem('token')
    if (!token) {
      console.warn('Blocking request because no token exists')
      return Promise.reject({ message: 'No token available' })
    }

    // 4️⃣ Attach token to authorized routes
    config.headers.Authorization = `Bearer ${token}`
    return config
  },

  error => Promise.reject(error)
)

// ------------------------------------------------------------------
// 🔹 REFRESH TOKEN HANDLER (Prevents multiple simultaneous calls)
let isRefreshing = false
let refreshPromise: Promise<any> | null = null

let isLoggingOut = false
function forceLogout () {
  if (isLoggingOut) return // 🔥 stop multiple logout calls

  isLoggingOut = true
  localStorage.clear()

  showToast('error', 'Token expired. Logging out.....')

  // Small delay avoids re-triggering API calls during immediate reload
  setTimeout(() => {
    window.location.replace('/login') // better than href
  }, 100)
}

apiClient.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config
    const status = error.response?.status

    if (isLoggingOut) return Promise.reject(error) // ❌ Prevent infinite loop

    const requestUrl = originalRequest?.url || ''

    // Refresh API failed → force logout
    if (requestUrl.includes('api/auth/refresh/')) {
      forceLogout()
      return Promise.reject(error)
    }

    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      const refresh = localStorage.getItem('refreshToken')

      if (!refresh) {
        forceLogout()
        return Promise.reject(error)
      }

      if (!isRefreshing) {
        isRefreshing = true
        refreshPromise = AuthService.refreshToken(refresh)
          .then(res => {
            if (res?.access) {
              localStorage.setItem('token', res.access)
              apiClient.defaults.headers.Authorization = `Bearer ${res.access}`
              return res
            } else {
              throw new Error('Invalid refresh response')
            }
          })
          .catch(err => {
            forceLogout()
            throw err
          })
          .finally(() => {
            isRefreshing = false
          })
      }

      try {
        const res = await refreshPromise
        originalRequest.headers['Authorization'] = `Bearer ${res.access}`
        return apiClient(originalRequest)
      } catch (err) {
        forceLogout()
        return Promise.reject(err)
      }
    }

    // If still 401 after retry
    if (status === 401 && originalRequest._retry) {
      forceLogout()
      return Promise.reject(error)
    }

    return Promise.reject(error)
  }
)

export default apiClient
