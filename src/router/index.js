import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/portfolio', component: () => import('../views/PortfolioView.vue') },
  { path: '/about', component: () => import('../views/AboutView.vue') },
  { path: '/contact', component: () => import('../views/ContactView.vue') },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
