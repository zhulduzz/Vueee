// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'

const routes = [
  { path: '/all', name: 'All', component: Dashboard, props: { filter: 'all' } },
{ path: '/under21', name: 'Under21', component: Dashboard, props: { filter: 'under21' } },
{ path: '/over21', name: 'Over21', component: Dashboard, props: { filter: 'over21' } },

]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
