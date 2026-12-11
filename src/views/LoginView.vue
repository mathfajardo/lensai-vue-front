<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../auth'

const router = useRouter()

const email = ref('')
const senha = ref('')
const manterConectado = ref(false)
const mostrarSenha = ref(false)
const erro = ref('')
const carregando = ref(false)

async function entrar() {
  erro.value = ''
  carregando.value = true
  try {
    const sessao = await login(email.value, senha.value, manterConectado.value)
    router.push(sessao.admin ? '/admin' : '/otica')
  } catch {
    erro.value = 'E-mail ou senha inválidos.'
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen">
    <section class="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-blue-950 p-15 text-white lg:flex">
      <div class="flex items-center gap-2.5">
        <div class="flex size-9.5 items-center justify-center rounded-lg bg-blue-600">
          <span class="material-symbols-outlined">lens_blur</span>
        </div>
        <span class="text-2xl font-bold">Lens<span class="text-blue-400">AI</span></span>
      </div>

      <div class="relative mx-auto flex h-96 w-full items-center justify-center">
        <div class="absolute size-96 rounded-full border border-blue-400/15"></div>
        <div class="absolute size-80 rounded-full border border-blue-400/20"></div>
        <div class="absolute size-64 translate-x-10 rounded-full border border-blue-300/30 bg-blue-500/10"></div>
        <div
          class="absolute size-64 rounded-full border-4 border-blue-400/60 bg-linear-to-br from-blue-300/40 via-blue-600/40 to-blue-900/40 shadow-[0_0_80px_rgba(59,130,246,0.45)]"
        ></div>
        <div class="absolute h-px w-[130%] -rotate-25 bg-linear-to-r from-transparent via-cyan-300 to-transparent"></div>
      </div>

      <div class="max-w-lg">
        <p class="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-blue-200">
          <span class="material-symbols-outlined">lens_blur</span>
          TECNOLOGIA PARA ÓTICAS
        </p>
        <h1 class="mt-3 text-5xl leading-tight font-bold">Uma visão mais clara para sua ótica.</h1>
        <p class="mt-3 text-blue-100/80">
          Demonstrações de lentes no tablet e gestão de ordens de serviço no painel web.
        </p>
      </div>
    </section>

    <section class="flex flex-1 items-center justify-center bg-white p-8">
      <form class="w-full max-w-103" @submit.prevent="entrar">
        <span class="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-blue-700">
          <span class="material-symbols-outlined !text-base">verified_user</span>
          BACKOFFICE LENSAI
        </span>
        <h2 class="mt-3 text-4xl font-bold text-slate-900">Acesse seu painel</h2>
        <p class="mt-2 text-sm text-slate-500">Entre com seu e-mail e senha para continuar.</p>

        <label class="mt-7 block text-sm font-semibold text-slate-800" for="email">E-mail</label>
        <div class="mt-2 flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3.5 focus-within:border-blue-500">
          <span class="material-symbols-outlined text-slate-400">mail</span>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            placeholder="voce@otica.com.br"
            class="flex-1 text-sm outline-none"
          />
        </div>

        <label class="mt-4 block text-sm font-semibold text-slate-800" for="senha">Senha</label>
        <div class="mt-2 flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3.5 focus-within:border-blue-500">
          <span class="material-symbols-outlined text-slate-400">lock</span>
          <input
            id="senha"
            v-model="senha"
            :type="mostrarSenha ? 'text' : 'password'"
            required
            placeholder="Digite sua senha"
            class="flex-1 text-sm outline-none"
          />
          <button type="button" class="text-slate-400 hover:text-slate-700" @click="mostrarSenha = !mostrarSenha">
            <span class="material-symbols-outlined">{{ mostrarSenha ? 'visibility_off' : 'visibility' }}</span>
          </button>
        </div>

        <label class="mt-4 flex items-center gap-2 text-sm text-slate-600">
          <input v-model="manterConectado" type="checkbox" class="size-4 accent-blue-600" />
          Manter conectado
        </label>

        <p v-if="erro" class="mt-4 rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-700">{{ erro }}</p>

        <button
          type="submit"
          :disabled="carregando"
          class="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {{ carregando ? 'Entrando...' : 'Entrar no painel' }}
          <span class="material-symbols-outlined">arrow_forward</span>
        </button>

        <hr class="mt-6 border-slate-200" />
        <p class="mt-6 text-center text-sm text-slate-500">
          Primeiro acesso?
          <span class="font-semibold text-blue-700">Fale com o administrador da sua ótica.</span>
        </p>
      </form>
    </section>
  </div>
</template>
