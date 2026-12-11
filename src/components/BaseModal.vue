<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

defineProps<{ titulo: string }>()
defineEmits<{ fechar: [] }>()

const overflowAnterior = document.body.style.overflow

onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  document.body.style.overflow = overflowAnterior
})
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" @click.self="$emit('fechar')">
    <div class="flex max-h-full w-full max-w-lg flex-col rounded-2xl bg-white shadow-xl">
      <div class="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-4">
        <h2 class="text-lg font-semibold">{{ titulo }}</h2>
        <button class="text-slate-400 hover:text-slate-700" @click="$emit('fechar')">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      <div class="overflow-y-auto overscroll-contain px-6 py-5">
        <slot />
      </div>
    </div>
  </div>
</template>
