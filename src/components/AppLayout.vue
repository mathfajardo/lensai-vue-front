<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { auth, logout } from '../auth'
import api from '../services/api'

defineProps<{ menu: { to: string; label: string; icon: string }[] }>()

const router = useRouter()
const menuAberto = ref(false)

async function sair() {
  await api.post('/logout').catch(() => {})
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="flex min-h-screen bg-slate-50 text-slate-900">
    <div v-if="menuAberto" class="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" @click="menuAberto = false"></div>
    <aside
      class="fixed inset-y-0 left-0 z-40 flex w-61 shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-white px-4 py-7 transition-transform lg:static lg:translate-x-0"
      :class="menuAberto ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="flex items-center gap-2.5 px-2">
        <div class="flex size-9.5 items-center justify-center rounded-lg bg-blue-600 text-white">
          <span class="material-symbols-outlined">lens_blur</span>
        </div>
        <span class="text-2xl font-bold">Lens<span class="text-blue-600">AI</span></span>
      </div>

      <div class="mt-6 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3.5">
        <div class="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <span class="material-symbols-outlined">{{ auth.sessao?.admin ? 'admin_panel_settings' : 'store' }}</span>
        </div>
        <span class="text-sm font-semibold">{{ auth.sessao?.admin ? 'Administração' : 'Área de trabalho' }}</span>
      </div>

      <p class="mt-6 px-1 text-[11px] font-semibold tracking-wider text-slate-500">NAVEGAÇÃO</p>
      <nav class="mt-1.5 flex flex-col gap-1">
        <RouterLink
          v-for="item in menu"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-2.5 rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-slate-100"
          active-class="bg-blue-50 font-semibold text-blue-700 hover:bg-blue-50"
          @click="menuAberto = false"
        >
          <span class="material-symbols-outlined">{{ item.icon }}</span>
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex h-19 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
        <div class="flex items-center gap-2 text-sm">
          <button class="mr-1 text-slate-500 hover:text-slate-900 lg:hidden" @click="menuAberto = true">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <span class="text-slate-500">LensAI</span>
          <span class="material-symbols-outlined text-slate-400">chevron_right</span>
          <span class="font-semibold">{{ $route.meta.titulo }}</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="flex size-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <span class="material-symbols-outlined">person</span>
          </div>
          <span class="hidden text-sm font-semibold sm:inline">{{ auth.sessao?.nome }}</span>
          <button
            class="ml-2 flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            @click="sair"
          >
            <span class="material-symbols-outlined">logout</span>
            <span class="hidden sm:inline">Sair</span>
          </button>
        </div>
      </header>

      <main class="flex-1 px-4 py-5 sm:px-8 sm:py-7">
        <RouterView />
      </main>
    </div>
  </div>
</template>
