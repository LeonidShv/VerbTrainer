<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCounterStore } from '@/features/vocabulary/store/counter'
import ChooseAnswer from '@/features/vocabulary/components/ChooseAnswer.vue'
import VButton from '@/shared/ui/button/VButton.vue'
import type { Answer } from '@/features/vocabulary/components/ChooseAnswer.vue'
import { vocabularyList } from '@/features/vocabulary/constants/verbsA1'

const counter = useCounterStore()

const firstTenVerbs = vocabularyList.slice(0, 10)
const currentQuestionIndex = ref(0)

const questions = computed(() =>
  firstTenVerbs.map((verb) => {
    const answers: Answer[] = [
      {
        value: verb.translation.ru,
        label: verb.translation.ru,
      },
      ...verb.wrongTranslations.ru.map((translation) => ({
        value: translation,
        label: translation,
      })),
    ]

    return {
      text: `Какой правильный перевод глагола "${verb.infinitive}"?`,
      answers,
      correctAnswerId: verb.translation.ru,
    }
  })
)

const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])

const isComplete = computed(() => currentQuestionIndex.value >= firstTenVerbs.length)

const handleNext = () => {
  currentQuestionIndex.value++
}
</script>

<template>
  <div class="vocabulary-feature">
    <section class="counter-section">
      <VButton type="primary" @click="counter.increment()">Увеличить счётчик</VButton>
      <p>Счётчик: {{ counter.count }}</p>
    </section>

    <section class="choose-answer-section">
      <ChooseAnswer v-if="!isComplete" :key="currentQuestionIndex" :question="currentQuestion"
        :current-index="currentQuestionIndex" :total="firstTenVerbs.length" @next="handleNext" />

      <div v-else class="success-message">
        <div class="success-icon">✨</div>
        <h2>Поздравляем!</h2>
        <p>Вы успешно ответили на все 10 вопросов!</p>
        <VButton type="primary" @click="currentQuestionIndex = 0"> Начать заново </VButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vocabulary-feature {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 20px;
}

.counter-section {
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.counter-section p {
  margin: 0;
  color: #333;
  font-weight: 500;
}

.choose-answer-section {
  width: 100%;
}

.success-message {
  max-width: 540px;
  margin: 20px auto;
  padding: 60px 32px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fbff 100%);
  border-radius: 16px;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.08),
    0 2px 8px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(103, 194, 58, 0.2);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.success-icon {
  font-size: 48px;
  animation: bounce 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.success-message h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
}

.success-message p {
  margin: 0;
  font-size: 16px;
  color: #666;
  line-height: 1.6;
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
</style>
