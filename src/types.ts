export interface Plano {
  id: number
  nome: string
  valor: string
  limite_usuarios: number
  ativo: boolean | number
}

export interface Empresa {
  id: number
  plano_id: number
  tipo_documento: 'cpf' | 'cnpj'
  documento: string
  nome: string
  data_vencimento: string
  ativo: boolean | number
  cep: string
  estado: string
  cidade: string
  bairro: string
  rua: string
  numero: number
  email: string
  razao_social: string
}

export interface Usuario {
  id: number
  empresa_id: number | null
  nome: string
  email: string
  admin: boolean | number
  ativo: boolean | number
}
