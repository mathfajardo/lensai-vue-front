<script setup lang="ts">
import { requisicoesPendentes } from '../loading'
</script>

<template>
  <div v-if="requisicoesPendentes > 0" class="fixed inset-x-0 top-0 z-70 h-1 overflow-hidden bg-blue-100">
    <div class="animate-barra h-full w-1/3 bg-blue-600"></div>
  </div>
</template>
