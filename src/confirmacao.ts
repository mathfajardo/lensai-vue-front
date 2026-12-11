import { ref } from 'vue'

export const pedido = ref<{ mensagem: string; responder: (ok: boolean) => void } | null>(null)

export function confirmar(mensagem: string) {
  return new Promise<boolean>((resolve) => {
    pedido.value = {
      mensagem,
      responder: (ok) => {
        pedido.value = null
        resolve(ok)
      },
    }
  })
}
