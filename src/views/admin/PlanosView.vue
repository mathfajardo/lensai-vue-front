<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Mask } from 'maska'
import { vMaska } from 'maska/vue'
import api from '../../services/api'
import BaseModal from '../../components/BaseModal.vue'
import { sucesso } from '../../toast'
import { confirmar } from '../../confirmacao'
import type { Plano } from '../../types'

const planos = ref<Plano[]>([])
const modalAberto = ref(false)
const editandoId = ref<number | null>(null)
const mascaraValor = { number: { locale: 'pt-BR', fraction: 2, unsigned: true } }
const form = ref({ nome: '', valor: '', limite_usuarios: 1, ativo: true })
const erros = ref<Record<string, string[]>>({})
const salvando = ref(false)
const carregando = ref(true)

async function carregar() {
  try {
    const { data } = await api.get('/planos')
    planos.value = data.data
  } finally {
    carregando.value = false
  }
}

function abrir(plano?: Plano) {
  editandoId.value = plano?.id ?? null
  form.value = plano
    ? {
        nome: plano.nome,
        valor: Number(plano.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 }),
        limite_usuarios: plano.limite_usuarios,
        ativo: Boolean(plano.ativo),
      }
    : { nome: '', valor: '', limite_usuarios: 1, ativo: true }
  erros.value = {}
  modalAberto.value = true
}

async function salvar() {
  salvando.value = true
  try {
    const payload = { ...form.value, valor: new Mask(mascaraValor).unmasked(form.value.valor) }
    const { data } = editandoId.value
      ? await api.put(`/planos/${editandoId.value}`, payload)
      : await api.post('/planos', payload)
    sucesso(data.message)
    modalAberto.value = false
    await carregar()
  } catch (e: any) {
    erros.value = e.response?.data?.errors ?? {}
  } finally {
    salvando.value = false
  }
}

async function desativar(plano: Plano) {
  if (!(await confirmar(`Desativar o plano "${plano.nome}"?`))) return
  const { data } = await api.delete(`/planos/${plano.id}`)
  sucesso(data.message)
  await carregar()
}

const moeda = (valor: string) => Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

onMounted(carregar)
</script>

<template>
  <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p class="text-[11px] font-semibold tracking-wider text-blue-600">CADASTROS</p>
      <h1 class="mt-1 text-3xl font-bold sm:text-4xl">Planos</h1>
      <p class="mt-1.5 text-sm text-slate-500">Planos disponíveis para as óticas.</p>
    </div>
    <button class="btn-primario" @click="abrir()">
      <span class="material-symbols-outlined">add</span>
      Novo plano
    </button>
  </div>

  <div class="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
    <table class="tabela w-full whitespace-nowrap">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Valor</th>
          <th>Limite de usuários</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="plano in planos" :key="plano.id">
          <td class="font-medium">{{ plano.nome }}</td>
          <td>{{ moeda(plano.valor) }}</td>
          <td>{{ plano.limite_usuarios }}</td>
          <td>
            <span
              class="rounded-full px-2.5 py-1 text-xs font-semibold"
              :class="plano.ativo ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'"
            >
              {{ plano.ativo ? 'Ativo' : 'Inativo' }}
            </span>
          </td>
          <td class="text-right whitespace-nowrap">
            <button class="text-slate-400 hover:text-blue-600" title="Editar" @click="abrir(plano)">
              <span class="material-symbols-outlined">edit</span>
            </button>
            <button v-if="plano.ativo" class="ml-3 text-slate-400 hover:text-red-600" title="Desativar" @click="desativar(plano)">
              <span class="material-symbols-outlined">block</span>
            </button>
          </td>
        </tr>
        <tr v-if="!planos.length">
          <td colspan="5" class="py-10 text-center text-slate-500">{{ carregando ? 'Carregando...' : 'Nenhum plano cadastrado.' }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <BaseModal v-if="modalAberto" :titulo="editandoId ? 'Editar plano' : 'Novo plano'" @fechar="modalAberto = false">
    <form class="flex flex-col gap-4" @submit.prevent="salvar">
      <div>
        <label class="rotulo">Nome</label>
        <input v-model="form.nome" class="campo" />
        <p v-if="erros.nome" class="erro-campo">{{ erros.nome[0] }}</p>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="rotulo">Valor (R$)</label>
          <input v-model="form.valor" v-maska="mascaraValor" inputmode="decimal" class="campo" />
          <p v-if="erros.valor" class="erro-campo">{{ erros.valor[0] }}</p>
        </div>
        <div>
          <label class="rotulo">Limite de usuários</label>
          <input v-model.number="form.limite_usuarios" type="number" min="1" class="campo" />
          <p v-if="erros.limite_usuarios" class="erro-campo">{{ erros.limite_usuarios[0] }}</p>
        </div>
      </div>
      <label class="flex items-center gap-2 text-sm">
        <input v-model="form.ativo" type="checkbox" class="size-4 accent-blue-600" />
        Ativo
      </label>
      <div class="mt-2 flex justify-end gap-2">
        <button type="button" class="btn-secundario" @click="modalAberto = false">Cancelar</button>
        <button type="submit" class="btn-primario" :disabled="salvando">Salvar</button>
      </div>
    </form>
  </BaseModal>
</template>
