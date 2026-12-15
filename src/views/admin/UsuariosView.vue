<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '../../services/api'
import BaseModal from '../../components/BaseModal.vue'
import { sucesso } from '../../toast'
import { confirmar } from '../../confirmacao'
import type { Empresa, Usuario } from '../../types'

const usuarios = ref<Usuario[]>([])
const empresas = ref<Empresa[]>([])
const modalAberto = ref(false)
const editandoId = ref<number | null>(null)
const formVazio = () => ({
  empresa_id: null as number | null,
  nome: '',
  email: '',
  password: '',
  admin: false,
  ativo: true,
})
const form = ref(formVazio())
const erros = ref<Record<string, string[]>>({})
const salvando = ref(false)
const carregando = ref(true)

async function carregar() {
  try {
    const [resUsuarios, resEmpresas] = await Promise.all([api.get('/users'), api.get('/empresas')])
    usuarios.value = resUsuarios.data.data
    empresas.value = resEmpresas.data.data
  } finally {
    carregando.value = false
  }
}

function abrir(usuario?: Usuario) {
  editandoId.value = usuario?.id ?? null
  form.value = usuario
    ? {
        empresa_id: usuario.empresa_id,
        nome: usuario.nome,
        email: usuario.email,
        password: '',
        admin: Boolean(usuario.admin),
        ativo: Boolean(usuario.ativo),
      }
    : formVazio()
  erros.value = {}
  modalAberto.value = true
}

async function salvar() {
  salvando.value = true
  try {
    const { password, ...dados } = form.value
    const { data } = editandoId.value
      ? await api.put(`/users/${editandoId.value}`, password ? form.value : dados)
      : await api.post('/users', form.value)
    sucesso(data.message)
    modalAberto.value = false
    await carregar()
  } catch (e: any) {
    erros.value = e.response?.data?.errors ?? {}
  } finally {
    salvando.value = false
  }
}

async function desativar(usuario: Usuario) {
  if (!(await confirmar(`Desativar o usuário "${usuario.nome}"?`))) return
  const { data } = await api.delete(`/users/${usuario.id}`)
  sucesso(data.message)
  await carregar()
}

const nomeEmpresa = (id: number | null) => empresas.value.find((e) => e.id === id)?.nome ?? '—'

onMounted(carregar)
</script>

<template>
  <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p class="text-[11px] font-semibold tracking-wider text-blue-600">CADASTROS</p>
      <h1 class="mt-1 text-3xl font-bold sm:text-4xl">Usuários</h1>
      <p class="mt-1.5 text-sm text-slate-500">Administradores e usuários das óticas.</p>
    </div>
    <button class="btn-primario" @click="abrir()">
      <span class="material-symbols-outlined">add</span>
      Novo usuário
    </button>
  </div>

  <div class="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
    <table class="tabela w-full whitespace-nowrap">
      <thead>
        <tr>
          <th>Nome</th>
          <th>E-mail</th>
          <th>Empresa</th>
          <th>Perfil</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="usuario in usuarios" :key="usuario.id">
          <td class="font-medium">{{ usuario.nome }}</td>
          <td>{{ usuario.email }}</td>
          <td>{{ nomeEmpresa(usuario.empresa_id) }}</td>
          <td>{{ usuario.admin ? 'Admin' : 'Ótica' }}</td>
          <td>
            <span
              class="rounded-full px-2.5 py-1 text-xs font-semibold"
              :class="usuario.ativo ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'"
            >
              {{ usuario.ativo ? 'Ativo' : 'Inativo' }}
            </span>
          </td>
          <td class="text-right whitespace-nowrap">
            <button class="text-slate-400 hover:text-blue-600" title="Editar" @click="abrir(usuario)">
              <span class="material-symbols-outlined">edit</span>
            </button>
            <button v-if="usuario.ativo" class="ml-3 text-slate-400 hover:text-red-600" title="Desativar" @click="desativar(usuario)">
              <span class="material-symbols-outlined">block</span>
            </button>
          </td>
        </tr>
        <tr v-if="!usuarios.length">
          <td colspan="6" class="py-10 text-center text-slate-500">{{ carregando ? 'Carregando...' : 'Nenhum usuário cadastrado.' }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <BaseModal v-if="modalAberto" :titulo="editandoId ? 'Editar usuário' : 'Novo usuário'" @fechar="modalAberto = false">
    <form class="flex flex-col gap-4" @submit.prevent="salvar">
      <div>
        <label class="rotulo">Nome</label>
        <input v-model="form.nome" class="campo" />
        <p v-if="erros.nome" class="erro-campo">{{ erros.nome[0] }}</p>
      </div>
      <div>
        <label class="rotulo">E-mail</label>
        <input v-model="form.email" type="email" class="campo" />
        <p v-if="erros.email" class="erro-campo">{{ erros.email[0] }}</p>
      </div>
      <div>
        <label class="rotulo">Senha</label>
        <input
          v-model="form.password"
          type="password"
          class="campo"
          :placeholder="editandoId ? 'Deixe em branco para manter a atual' : ''"
        />
        <p v-if="erros.password" class="erro-campo">{{ erros.password[0] }}</p>
      </div>
      <div>
        <label class="rotulo">Empresa</label>
        <select v-model="form.empresa_id" class="campo">
          <option :value="null">Nenhuma</option>
          <option v-for="empresa in empresas" :key="empresa.id" :value="empresa.id">{{ empresa.nome }}</option>
        </select>
        <p v-if="erros.empresa_id" class="erro-campo">{{ erros.empresa_id[0] }}</p>
      </div>
      <div class="flex gap-6">
        <label class="flex items-center gap-2 text-sm">
          <input v-model="form.admin" type="checkbox" class="size-4 accent-blue-600" />
          Administrador
        </label>
        <label class="flex items-center gap-2 text-sm">
          <input v-model="form.ativo" type="checkbox" class="size-4 accent-blue-600" />
          Ativo
        </label>
      </div>
      <div class="mt-2 flex justify-end gap-2">
        <button type="button" class="btn-secundario" @click="modalAberto = false">Cancelar</button>
        <button type="submit" class="btn-primario" :disabled="salvando">Salvar</button>
      </div>
    </form>
  </BaseModal>
</template>
