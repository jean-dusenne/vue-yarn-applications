import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '',
    name: 'refill.home',
    component: () => import('./views/HomeView.vue'),
  },
  {
    path: 'about',
    name: 'refill.about',
    component: () => import('./views/AboutView.vue'),
  },
]
