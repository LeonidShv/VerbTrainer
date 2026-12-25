<template>
  <div class="success-message">
    <div class="success-icon">✨</div>
    <h2>{{ t('exercise.successTitle') }}</h2>
    <p>{{ t('exercise.successMessage') }}</p>

    <div class="score">
      <span class="score-value">{{ correctCountFromStore }}/{{ total }}</span>
      <span class="score-percentage">({{ scorePercentage }}%)</span>
    </div>

    <div v-if="wrongAnswersFromStore.length > 0" class="wrong-answers">
      <h3>{{ t('exercise.mistakes') || 'Your mistakes:' }}</h3>
      <div v-for="(answer, index) in wrongAnswersFromStore" :key="index" class="wrong-item">
        <p class="question">{{ answer.question }}</p>
        <div class="answer-row">
          <span class="user-answer">❌ {{ answer.userAnswer }}</span>
          <span class="correct-answer">✅ {{ answer.correctAnswer }}</span>
        </div>
      </div>
    </div>

    <VButton type="primary" block size="large" @click="emit('handleRestart')">
      {{ t('exercise.repeatButton') }}
    </VButton>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import VButton from '@/shared/components/button/VButton.vue'
import { type WrongAnswer } from '@/features/vocabulary/store/vocabulary'


const emit = defineEmits<{
  handleRestart: []
}>()
const { t } = useI18n()

interface Props {
  correctCountFromStore: number
  total?: number
  wrongAnswersFromStore: WrongAnswer[] // answer
}

const props = withDefaults(defineProps<Props>(), {
  correctCountFromStore: 0,
  total: 1,
  wrongAnswersFromStore: () => []
})

onMounted(() => {
  console.log(props.wrongAnswersFromStore);
  
})

const scorePercentage = computed(() => Math.round((props.correctCountFromStore / props.total) * 100))

</script>

<style lang="scss" scoped>
.success-message {
  padding: 60px 32px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    padding: 24px 16px;
    gap: 12px;
  }
}

.success-message h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;

  @media (max-width: 768px) {
    font-size: 20px;
  }
}

.success-message p {
  margin: 0;
  font-size: 16px;
  color: #666;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 14px;
  }
}

.success-icon {
  font-size: 48px;
  animation: bounce 0.6s cubic-bezier(0.4, 0, 0.2, 1);

  @media (max-width: 768px) {
    font-size: 36px;
  }
}

@keyframes bounce {
  0% {
    transform: scale(0) rotate(-45deg);
  }

  50% {
    transform: scale(1.1);
  }

  100% {
    transform: scale(1) rotate(0deg);
  }
}

.score {
  font-size: 20px;
  font-weight: 700;
  color: #409eff;
  margin: 16px 0;
  padding: 16px;
  background-color: #f0f9ff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  @media (max-width: 768px) {
    font-size: 16px;
    margin: 12px 0;
    padding: 12px;
    flex-direction: column;
  }
}

.score-value {
  font-size: 32px;
  color: #409eff;

  @media (max-width: 768px) {
    font-size: 24px;
  }
}

.score-percentage {
  font-size: 16px;
  color: #666;

  @media (max-width: 768px) {
    font-size: 14px;
  }
}

.wrong-answers {
  margin-top: 24px;
  padding: 20px;
  background-color: #fef2f2;
  border-radius: 8px;
  overflow-y: auto;
  text-align: left;
  width: 100%;

  @media (max-width: 768px) {
    margin-top: 16px;
    padding: 12px;
    max-height: 300px;
  }
}

.wrong-answers h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  color: #1f2937;
  text-align: left;

  @media (max-width: 768px) {
    margin: 0 0 12px 0;
    font-size: 14px;
  }
}

.wrong-item {
  padding: 12px;
  margin-bottom: 12px;
  background-color: white;
  border-left: 3px solid #f56c6c;
  border-radius: 4px;

  @media (max-width: 768px) {
    padding: 8px;
    margin-bottom: 8px;
  }
}

.wrong-item:last-child {
  margin-bottom: 0;
}

.question {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #333;
  font-weight: 500;

  @media (max-width: 768px) {
    margin: 0 0 6px 0;
    font-size: 12px;
  }
}

.answer-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
}

.user-answer {
  padding: 6px 12px;
  background-color: #f56c6c;
  color: white;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
}

.correct-answer {
  padding: 6px 12px;
  background-color: #67c23a;
  color: white;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
}

.user-answer,
.correct-answer {
  @media (max-width: 768px) {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>