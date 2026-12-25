<template>
  <div class="card-header">
    <div class="header-content">
      <h2 v-html="questionText" class="question-text" />
      <p
        v-if="isChecked"
        class="answer-result-status" 
        :class="isCorrect ? 'success' : 'error'"
      >
        {{ isCorrect ? 'Okay!' : 'False!' }}
      </p>
    </div>
    <div class="progress-indicator">{{ currentIndex + 1 }}/{{ total }}</div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  questionText: string
  isCorrect: boolean
  isChecked: boolean
  currentIndex: number
  total: number
}

withDefaults(defineProps<Props>(), {
  isCorrect: false,
  isChecked: false,
  questionText: '',
  currentIndex: 0,
  total: 1,
})
</script>

<style lang="scss">
.card-header {
  border-bottom: 2px solid #e8f4fd;
  padding-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;

  @media (max-width: 768px) {
    padding-bottom: 12px;
    gap: 4px;
  }
}

.header-content {
  flex: 1;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  display: flex;

  @media (max-width: 768px) {
    gap: 8px;
  }
}

.question-text {
  margin: 0;
  font-size: 20px;
  min-height: 60px;
  font-weight: 400;
  color: #1f2937;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 16px;
    min-height: 72px;
  }
}

.answer-result-status {
  width: fit-content;
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
  color: white;

   @media (max-width: 768px) {
      padding: 4px 8px;
      font-size: 13px;
  }
}

.answer-result-status.success {
  background-color: #67c23a;
}

.answer-result-status.error {
  background-color: #f56c6c;
}

.progress-indicator {
  font-size: 14px;
  font-weight: 600;
  color: #666;
  padding: 4px 10px;
  background-color: #f5f7fa;
  border-radius: 6px;
  white-space: nowrap;

  @media (max-width: 768px) {
    padding: 3px 8px;
    font-size: 12px;
  }
}
</style>