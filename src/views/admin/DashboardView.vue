<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import api from '../../services/api'

const totalClientes = ref<number | null>(null)

const indicadores = computed(() => [
  { titulo: 'Total de clientes', icon: 'description', valor: totalClientes.value, legenda: 'Empresas cadastradas' },
  { titulo: 'Indicador 2', icon: 'store' },
  { titulo: 'Indicador 3', icon: 'lens_blur' },
  { titulo: 'Indicador 4', icon: 'inventory_2' },
])

onMounted(async () => {
  const { data } = await api.get('/dashboard/total-clientes')
  totalClientes.value = data.data.total
})
</script>

<template>
  <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p class="text-[11px] font-semibold tracking-wider text-blue-600">DASHBOARD</p>
      <div class="mt-1 flex items-center gap-3">
        <h1 class="text-3xl font-bold sm:text-4xl">Visão geral</h1>
        <span class="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">Em breve</span>
      </div>
      <p class="mt-1.5 text-sm text-slate-500">Modelo para organizar indicadores e acompanhar dados.</p>
    </div>
    <button disabled class="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 disabled:opacity-60">
      <span class="material-symbols-outlined !text-base">calendar_today</span>
      Selecionar período
      <span class="material-symbols-outlined !text-base">expand_more</span>
    </button>
  </div>

  <div class="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
    <div v-for="indicador in indicadores" :key="indicador.titulo" class="rounded-2xl border border-slate-200 bg-white px-4 py-3.5">
      <div class="flex items-center justify-between">
        <span class="text-sm font-medium text-slate-700">{{ indicador.titulo }}</span>
        <div class="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <span class="material-symbols-outlined !text-lg">{{ indicador.icon }}</span>
        </div>
      </div>
      <p class="mt-2 text-3xl font-bold">{{ indicador.valor ?? '—' }}</p>
      <p class="mt-0.5 text-xs text-slate-500">{{ indicador.legenda ?? 'Sem dados' }}</p>
    </div>
  </div>

  <div class="mt-5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1fr_330px]">
    <div class="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 class="text-lg font-semibold">Evolução no período</h2>
      <p class="text-xs text-slate-500">Série temporal</p>
      <div class="mt-3 flex h-49 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
        Área do gráfico
      </div>
    </div>
    <div class="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 class="text-lg font-semibold">Distribuição</h2>
      <p class="text-xs text-slate-500">Comparação por categoria</p>
      <div class="mt-3 flex h-49 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
        Área de distribuição
      </div>
    </div>
  </div>

  <div class="mt-5 rounded-2xl border border-slate-200 bg-white">
    <h2 class="border-b border-slate-100 px-5 py-5 text-lg font-semibold">Registros recentes</h2>
    <div class="p-5">
      <div class="flex h-27 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
        Área da tabela
      </div>
    </div>
  </div>
</template>
