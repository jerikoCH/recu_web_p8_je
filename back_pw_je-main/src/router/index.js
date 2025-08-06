import { createRouter, createWebHistory } from 'vue-router'

import EstudianteCompletoView from '../views/EstudianteCompletoView.vue'

const routes = [
  {
    path: '/',
    name: 'estudianteCompleto',
    component: EstudianteCompletoView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
