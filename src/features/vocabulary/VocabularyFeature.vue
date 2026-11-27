<script setup lang="ts">
import { useCounterStore } from '@/features/vocabulary/store/counter'
import ChooseAnswer from '@/features/vocabulary/components/ChooseAnswer.vue'
import VButton from '@/shared/ui/button/VButton.vue'
import type { Question, Answer } from '@/features/vocabulary/components/ChooseAnswer.vue'
import { vocabularyList } from '@/features/vocabulary/constants/verbsA1'

const counter = useCounterStore()

const firstVerb = vocabularyList[0]!

const answers: Answer[] = [
  {
    value: firstVerb.translation.ru,
    label: firstVerb.translation.ru,
  },
  ...firstVerb.wrongTranslations.ru.map((translation) => ({
    value: translation,
    label: translation,
  })),
]

const question: Question = {
  text: `Какой правильный перевод глагола "${firstVerb.infinitive}"?`,
  answers,
  correctAnswerId: firstVerb.translation.ru,
}
</script>

<template>
  <div class="vocabulary-feature">
    <section class="counter-section">
      <VButton type="primary" @click="counter.increment()">Увеличить счётчик</VButton>
      <p>Счётчик: {{ counter.count }}</p>
    </section>

    <section class="choose-answer-section">
      <ChooseAnswer :question="question" />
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
</style>
