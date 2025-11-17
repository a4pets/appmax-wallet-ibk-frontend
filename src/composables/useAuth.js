import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

const user = ref(null)
const token = ref(localStorage.getItem('token'))

export function useAuth() {
  const router = useRouter()

  const isAuthenticated = computed(() => !!token.value)

  const login = async (email, password) => {
    try {
      const response = await api.login({ email, password })
      token.value = response.data.data.token
      user.value = response.data.data.user
      localStorage.setItem('token', token.value)
      localStorage.setItem('user', JSON.stringify(user.value))
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.data?.error || 'Erro ao fazer login'
      }
    }
  }

  const register = async (data) => {
    try {
      const response = await api.register(data)
      token.value = response.data.data.token
      user.value = response.data.data.user
      localStorage.setItem('token', token.value)
      localStorage.setItem('user', JSON.stringify(user.value))
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao registrar'
      }
    }
  }

  const logout = async () => {
    try {
      await api.logout()
    } catch (error) {
      // Continua com logout mesmo se a API falhar
    }
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  const loadUser = () => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
    }
  }

  return {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    loadUser
  }
}
