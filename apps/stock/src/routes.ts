import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '',
    name: 'stock.home',
    component: () => import('./views/HomeView.vue'),
  },
  {
    path: 'about',
    name: 'stock.about',
    component: () => import('./views/AboutView.vue'),
  },
]
