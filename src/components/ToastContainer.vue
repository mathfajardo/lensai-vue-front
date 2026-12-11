<script setup lang="ts">
import { fechar, toasts } from '../toast'
</script>

<template>
  <div class="fixed top-4 right-4 left-4 z-60 flex flex-col gap-2 sm:left-auto sm:w-80">
    <TransitionGroup
      enter-from-class="translate-x-4 opacity-0"
      leave-to-class="translate-x-4 opacity-0"
      enter-active-class="transition duration-200"
      leave-active-class="transition duration-200"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="flex items-start gap-3 rounded-xl border bg-white px-4 py-3 shadow-lg"
        :class="toast.tipo === 'sucesso' ? 'border-green-200' : 'border-red-200'"
      >
        <span
          class="material-symbols-outlined"
          :class="toast.tipo === 'sucesso' ? 'text-green-600' : 'text-red-600'"
        >
          {{ toast.tipo === 'sucesso' ? 'check_circle' : 'error' }}
        </span>
        <p class="flex-1 text-sm text-slate-700">{{ toast.mensagem }}</p>
        <button class="text-slate-400 hover:text-slate-700" @click="fechar(toast.id)">
          <span class="material-symbols-outlined !text-lg">close</span>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
