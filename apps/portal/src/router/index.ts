import { createRouter, createWebHistory } from 'vue-router'
import { routes as stockRoutes } from 'stock/routes'
import { routes as refillRoutes } from 'refill/routes'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/stock', children: stockRoutes },
    { path: '/refill', children: refillRoutes },
  ],
})

export default router
