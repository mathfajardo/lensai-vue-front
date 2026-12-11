<script setup lang="ts">
import BaseModal from './BaseModal.vue'
import { pedido } from '../confirmacao'
</script>

<template>
  <BaseModal v-if="pedido" titulo="Confirmar ação" @fechar="pedido.responder(false)">
    <p class="text-sm text-slate-600">{{ pedido.mensagem }}</p>
    <div class="mt-6 flex justify-end gap-2">
      <button class="btn-secundario" @click="pedido.responder(false)">Cancelar</button>
      <button
        class="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
        @click="pedido.responder(true)"
      >
        Confirmar
      </button>
    </div>
  </BaseModal>
</template>
