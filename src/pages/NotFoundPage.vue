<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import VButton from '@/shared/components/button/VButton.vue'

const router = useRouter()
const { t } = useI18n()

const handleGoHome = () => {
  router.push({ name: 'vocabulary', params: { lesson: 1 } })
}
</script>

<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="error-code">404</div>
      <h1>{{ t('notFound.title') || 'Page Not Found' }}</h1>
      <p>{{ t('notFound.description') || 'The page you are looking for does not exist.' }}</p>
      <VButton type="primary" size="large" @click="handleGoHome">
        {{ t('notFound.backToFirst') || 'Back to First Lesson' }}
      </VButton>
    </div>
  </div>
</template>

<style scoped>
.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
}

.not-found-content {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.error-code {
  font-size: 120px;
  font-weight: 700;
  color: #409eff;
  line-height: 1;
  margin-bottom: 20px;
  opacity: 0.8;
}

h1 {
  margin: 0;
  font-size: 32px;
  color: #1f2937;
  font-weight: 700;
}

p {
  margin: 0;
  font-size: 16px;
  color: #666;
  max-width: 400px;
  line-height: 1.6;
}

:deep(.el-button--large) {
  padding: 11px 23px;
  font-size: 15px;
  min-width: 200px;
}
</style>
