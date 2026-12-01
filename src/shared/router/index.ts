import { createRouter, createWebHistory } from 'vue-router'
import VocabularyPage from '../../pages/vocabulary/VocabularyPage.vue'

export const routes = [
  {
    path: '/unregel-verben-a1/:lesson?',
    name: 'vocabulary',
    component: VocabularyPage,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
