<script setup lang="ts">
defineProps<{ titulo: string }>()
defineEmits<{ fechar: [] }>()
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" @click.self="$emit('fechar')">
    <div class="w-full max-w-lg rounded-2xl bg-white shadow-xl">
      <div class="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <h2 class="text-lg font-semibold">{{ titulo }}</h2>
        <button class="text-slate-400 hover:text-slate-700" @click="$emit('fechar')">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      <div class="px-6 py-5">
        <slot />
      </div>
    </div>
  </div>
</template>
