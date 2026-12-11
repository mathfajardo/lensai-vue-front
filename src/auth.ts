import { reactive } from 'vue'
import api from './services/api'

interface Sessao {
  token: string
  admin: boolean
  nome: string
}

const CHAVE = 'lensai_sessao'

function carregar(): Sessao | null {
  const salvo = localStorage.getItem(CHAVE) ?? sessionStorage.getItem(CHAVE)
  return salvo ? JSON.parse(salvo) : null
}

export const auth = reactive<{ sessao: Sessao | null }>({ sessao: carregar() })

export async function login(email: string, password: string, manterConectado: boolean) {
  const { data } = await api.post('/login', { email, password })
  const sessao: Sessao = data.data
  ;(manterConectado ? localStorage : sessionStorage).setItem(CHAVE, JSON.stringify(sessao))
  auth.sessao = sessao
  return sessao
}

export function logout() {
  localStorage.removeItem(CHAVE)
  sessionStorage.removeItem(CHAVE)
  auth.sessao = null
}
