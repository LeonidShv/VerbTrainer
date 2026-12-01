import { createRouter, createWebHashHistory } from 'vue-router'
import VocabularyPage from '../../pages/vocabulary/VocabularyPage.vue'
import NotFoundPage from '../../pages/NotFoundPage.vue'

export const routes = [
  {
    path: '/',
    redirect: { name: 'vocabulary', params: { lesson: 1 } },
  },
  {
    path: '/unregel-verben-a1/:lesson?',
    name: 'vocabulary',
    component: VocabularyPage,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFoundPage,
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
