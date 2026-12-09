import { createAppRouter } from 'shared'
import { routes as stockRoutes } from 'stock/routes'
import { routes as refillRoutes } from 'refill/routes'
import HomeView from '../views/HomeView.vue'

export default createAppRouter([
  { path: '/', name: 'home', component: HomeView },
  { path: '/stock', children: stockRoutes },
  { path: '/refill', children: refillRoutes },
])
