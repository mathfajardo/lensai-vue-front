<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { vMaska } from 'maska/vue'
import api from '../../services/api'
import BaseModal from '../../components/BaseModal.vue'
import { sucesso } from '../../toast'
import { confirmar } from '../../confirmacao'
import type { Empresa, Plano } from '../../types'

const empresas = ref<Empresa[]>([])
const planos = ref<Plano[]>([])
const modalAberto = ref(false)
const editandoId = ref<number | null>(null)
const formVazio = () => ({
  plano_id: null as number | null,
  tipo_documento: 'cnpj' as 'cpf' | 'cnpj',
  documento: '',
  nome: '',
  data_vencimento: '',
  ativo: true,
  cep: '',
  estado: '',
  cidade: '',
  bairro: '',
  rua: '',
  numero: null as number | null,
  email: '',
  razao_social: '',
})
const form = ref(formVazio())
const erros = ref<Record<string, string[]>>({})
const salvando = ref(false)
const carregando = ref(true)

async function carregar() {
  try {
    const [resEmpresas, resPlanos] = await Promise.all([api.get('/empresas'), api.get('/planos')])
    empresas.value = resEmpresas.data.data
    planos.value = resPlanos.data.data
  } finally {
    carregando.value = false
  }
}

function abrir(empresa?: Empresa) {
  editandoId.value = empresa?.id ?? null
  form.value = empresa
    ? {
        plano_id: empresa.plano_id,
        tipo_documento: empresa.tipo_documento,
        documento: empresa.documento,
        nome: empresa.nome,
        data_vencimento: empresa.data_vencimento,
        ativo: Boolean(empresa.ativo),
        cep: empresa.cep,
        estado: empresa.estado,
        cidade: empresa.cidade,
        bairro: empresa.bairro,
        rua: empresa.rua,
        numero: empresa.numero,
        email: empresa.email,
        razao_social: empresa.razao_social,
      }
    : formVazio()
  erros.value = {}
  modalAberto.value = true
}

async function salvar() {
  salvando.value = true
  try {
    const payload = {
      ...form.value,
      documento: form.value.documento.replace(/\D/g, ''),
      cep: form.value.cep.replace(/\D/g, ''),
    }
    const { data } = editandoId.value
      ? await api.put(`/empresas/${editandoId.value}`, payload)
      : await api.post('/empresas', payload)
    sucesso(data.message)
    modalAberto.value = false
    await carregar()
  } catch (e: any) {
    erros.value = e.response?.data?.errors ?? {}
  } finally {
    salvando.value = false
  }
}

async function desativar(empresa: Empresa) {
  if (!(await confirmar(`Desativar a empresa "${empresa.nome}"?`))) return
  const { data } = await api.delete(`/empresas/${empresa.id}`)
  sucesso(data.message)
  await carregar()
}

const nomePlano = (id: number) => planos.value.find((p) => p.id === id)?.nome ?? '—'
const data = (valor: string) => valor.split('-').reverse().join('/')

onMounted(carregar)
</script>

<template>
  <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p class="text-[11px] font-semibold tracking-wider text-blue-600">CADASTROS</p>
      <h1 class="mt-1 text-3xl font-bold sm:text-4xl">Empresas</h1>
      <p class="mt-1.5 text-sm text-slate-500">Óticas clientes da plataforma.</p>
    </div>
    <button class="btn-primario" @click="abrir()">
      <span class="material-symbols-outlined">add</span>
      Nova empresa
    </button>
  </div>

  <div class="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
    <table class="tabela w-full whitespace-nowrap">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Razão social</th>
          <th>Documento</th>
          <th>E-mail</th>
          <th>Endereço</th>
          <th>Plano</th>
          <th>Vencimento</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="empresa in empresas" :key="empresa.id">
          <td class="font-medium">{{ empresa.nome }}</td>
          <td>{{ empresa.razao_social }}</td>
          <td><span class="text-slate-500 uppercase">{{ empresa.tipo_documento }}</span> {{ empresa.documento }}</td>
          <td>{{ empresa.email }}</td>
          <td>{{ empresa.rua }}, {{ empresa.numero }} – {{ empresa.bairro }}, {{ empresa.cidade }}/{{ empresa.estado }}</td>
          <td>{{ nomePlano(empresa.plano_id) }}</td>
          <td>{{ data(empresa.data_vencimento) }}</td>
          <td>
            <span
              class="rounded-full px-2.5 py-1 text-xs font-semibold"
              :class="empresa.ativo ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'"
            >
              {{ empresa.ativo ? 'Ativa' : 'Inativa' }}
            </span>
          </td>
          <td class="text-right whitespace-nowrap">
            <button class="text-slate-400 hover:text-blue-600" title="Editar" @click="abrir(empresa)">
              <span class="material-symbols-outlined">edit</span>
            </button>
            <button v-if="empresa.ativo" class="ml-3 text-slate-400 hover:text-red-600" title="Desativar" @click="desativar(empresa)">
              <span class="material-symbols-outlined">block</span>
            </button>
          </td>
        </tr>
        <tr v-if="!empresas.length">
          <td colspan="9" class="py-10 text-center text-slate-500">{{ carregando ? 'Carregando...' : 'Nenhuma empresa cadastrada.' }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <BaseModal v-if="modalAberto" :titulo="editandoId ? 'Editar empresa' : 'Nova empresa'" @fechar="modalAberto = false">
    <form class="flex flex-col gap-4" @submit.prevent="salvar">
      <div>
        <label class="rotulo">Nome</label>
        <input v-model="form.nome" class="campo" />
        <p v-if="erros.nome" class="erro-campo">{{ erros.nome[0] }}</p>
      </div>
      <div>
        <label class="rotulo">Razão social</label>
        <input v-model="form.razao_social" class="campo" />
        <p v-if="erros.razao_social" class="erro-campo">{{ erros.razao_social[0] }}</p>
      </div>
      <div>
        <label class="rotulo">E-mail</label>
        <input v-model="form.email" type="email" class="campo" />
        <p v-if="erros.email" class="erro-campo">{{ erros.email[0] }}</p>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <div>
          <label class="rotulo">Tipo</label>
          <select v-model="form.tipo_documento" class="campo">
            <option value="cnpj">CNPJ</option>
            <option value="cpf">CPF</option>
          </select>
          <p v-if="erros.tipo_documento" class="erro-campo">{{ erros.tipo_documento[0] }}</p>
        </div>
        <div class="col-span-2">
          <label class="rotulo">Documento</label>
          <input
            v-model="form.documento"
            v-maska="form.tipo_documento === 'cpf' ? '###.###.###-##' : '##.###.###/####-##'"
            class="campo"
          />
          <p v-if="erros.documento" class="erro-campo">{{ erros.documento[0] }}</p>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <div>
          <label class="rotulo">CEP</label>
          <input v-model="form.cep" v-maska="'#####-###'" class="campo" />
          <p v-if="erros.cep" class="erro-campo">{{ erros.cep[0] }}</p>
        </div>
        <div>
          <label class="rotulo">Estado</label>
          <input v-model="form.estado" class="campo" />
          <p v-if="erros.estado" class="erro-campo">{{ erros.estado[0] }}</p>
        </div>
        <div>
          <label class="rotulo">Cidade</label>
          <input v-model="form.cidade" class="campo" />
          <p v-if="erros.cidade" class="erro-campo">{{ erros.cidade[0] }}</p>
        </div>
      </div>
      <div>
        <label class="rotulo">Bairro</label>
        <input v-model="form.bairro" class="campo" />
        <p v-if="erros.bairro" class="erro-campo">{{ erros.bairro[0] }}</p>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <div class="col-span-2">
          <label class="rotulo">Rua</label>
          <input v-model="form.rua" class="campo" />
          <p v-if="erros.rua" class="erro-campo">{{ erros.rua[0] }}</p>
        </div>
        <div>
          <label class="rotulo">Número</label>
          <input v-model.number="form.numero" type="number" class="campo" />
          <p v-if="erros.numero" class="erro-campo">{{ erros.numero[0] }}</p>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="rotulo">Plano</label>
          <select v-model="form.plano_id" class="campo">
            <option :value="null" disabled>Selecione</option>
            <option v-for="plano in planos" :key="plano.id" :value="plano.id">{{ plano.nome }}</option>
          </select>
          <p v-if="erros.plano_id" class="erro-campo">{{ erros.plano_id[0] }}</p>
        </div>
        <div>
          <label class="rotulo">Vencimento</label>
          <input v-model="form.data_vencimento" type="date" class="campo" />
          <p v-if="erros.data_vencimento" class="erro-campo">{{ erros.data_vencimento[0] }}</p>
        </div>
      </div>
      <label class="flex items-center gap-2 text-sm">
        <input v-model="form.ativo" type="checkbox" class="size-4 accent-blue-600" />
        Ativa
      </label>
      <div class="mt-2 flex justify-end gap-2">
        <button type="button" class="btn-secundario" @click="modalAberto = false">Cancelar</button>
        <button type="submit" class="btn-primario" :disabled="salvando">Salvar</button>
      </div>
    </form>
  </BaseModal>
</template>
