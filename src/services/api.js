import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

// Interceptor para adicionar token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Interceptor para tratar erros
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default {
  // Auth
  register(data) {
    return api.post('/auth/register', { data })
  },

  login(data) {
    return api.post('/auth/login', { data })
  },

  logout() {
    return api.post('/auth/logout')
  },

  me() {
    return api.get('/auth/me')
  },

  changePassword(data) {
    return api.post('/auth/change-password', { data })
  },

  // Wallet
  getBalance() {
    return api.get('/wallet/balance')
  },

  deposit(data) {
    return api.post('/wallet/deposit', { data })
  },

  withdraw(data) {
    return api.post('/wallet/withdraw', { data })
  },

  transfer(data) {
    return api.post('/wallet/transfer', { data })
  },

  getStatement(params) {
    return api.get('/wallet/statement', { params })
  },

  getTransaction(id) {
    return api.get(`/wallet/transaction/${id}`)
  },

  // Public
  getAccounts() {
    return api.get('/accounts')
  }
}
