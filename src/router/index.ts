import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../auth'
import AppLayout from '../components/AppLayout.vue'
import LoginView from '../views/LoginView.vue'

const menuAdmin = [
  { to: '/admin/dashboard', label: 'Visão geral', icon: 'grid_view' },
  { to: '/admin/planos', label: 'Planos', icon: 'sell' },
  { to: '/admin/empresas', label: 'Empresas', icon: 'store' },
  { to: '/admin/usuarios', label: 'Usuários', icon: 'group' },
]

const menuOtica = [{ to: '/otica', label: 'Visão geral', icon: 'grid_view' }]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    {
      path: '/admin',
      component: AppLayout,
      props: { menu: menuAdmin },
      meta: { auth: true, admin: true },
      children: [
        { path: '', redirect: '/admin/dashboard' },
        { path: 'dashboard', component: () => import('../views/admin/DashboardView.vue'), meta: { titulo: 'Visão geral' } },
        { path: 'planos', component: () => import('../views/admin/PlanosView.vue'), meta: { titulo: 'Planos' } },
        { path: 'empresas', component: () => import('../views/admin/EmpresasView.vue'), meta: { titulo: 'Empresas' } },
        { path: 'usuarios', component: () => import('../views/admin/UsuariosView.vue'), meta: { titulo: 'Usuários' } },
      ],
    },
    {
      path: '/otica',
      component: AppLayout,
      props: { menu: menuOtica },
      meta: { auth: true, admin: false },
      children: [
        { path: '', component: () => import('../views/otica/DashboardView.vue'), meta: { titulo: 'Visão geral' } },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/login' },
  ],
})

router.beforeEach((to) => {
  const sessao = auth.sessao
  const home = sessao?.admin ? '/admin' : '/otica'

  if (to.path === '/login') {
    return sessao ? home : true
  }
  if (to.meta.auth && !sessao) {
    return '/login'
  }
  if (to.meta.auth && to.meta.admin !== sessao?.admin) {
    return home
  }
  return true
})

export default router
