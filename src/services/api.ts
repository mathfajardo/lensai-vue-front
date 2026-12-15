import axios from 'axios'
import { auth, logout } from '../auth'
import router from '../router'
import { erro } from '../toast'
import { requisicoesPendentes } from '../loading'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  requisicoesPendentes.value++
  if (auth.sessao) {
    config.headers.Authorization = `Bearer ${auth.sessao.token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => {
    requisicoesPendentes.value--
    return response
  },
  (error) => {
    requisicoesPendentes.value--
    const status = error.response?.status
    if (status === 401) {
      logout()
      router.push('/login')
    } else if (status !== 422 && error.config?.url !== '/login') {
      erro(error.response?.data?.message ?? 'Erro inesperado. Tente novamente.')
    }
    return Promise.reject(error)
  },
)

export default api
