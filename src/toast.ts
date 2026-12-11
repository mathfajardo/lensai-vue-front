import { reactive } from 'vue'

interface Toast {
  id: number
  tipo: 'sucesso' | 'erro'
  mensagem: string
}

export const toasts = reactive<Toast[]>([])

let proximoId = 0

function mostrar(tipo: Toast['tipo'], mensagem: string) {
  const id = proximoId++
  toasts.push({ id, tipo, mensagem })
  setTimeout(() => fechar(id), 4000)
}

export function fechar(id: number) {
  const indice = toasts.findIndex((t) => t.id === id)
  if (indice !== -1) toasts.splice(indice, 1)
}

export const sucesso = (mensagem: string) => mostrar('sucesso', mensagem)
export const erro = (mensagem: string) => mostrar('erro', mensagem)
