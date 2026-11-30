<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import ChooseAnswer from '@/features/vocabulary/components/ChooseAnswer.vue'
import VButton from '@/shared/ui/button/VButton.vue'
import { vocabularyList } from '@/features/vocabulary/constants/verbsA1'
import { useVocabularyQuestions } from '@/features/vocabulary/composables/useVocabularyQuestions'
import { getVocabularyByLesson } from '@/features/vocabulary/composables/useLessonVocabulary'

const route = useRoute()
const currentQuestionIndex = ref(0)

const lessonNumber = computed(() => {
  const lesson = Number(route.query.lesson) || 1
  return Math.max(1, lesson)
})

const lessonVerbs = computed(() => getVocabularyByLesson(vocabularyList, lessonNumber.value))

const { questions } = useVocabularyQuestions(lessonVerbs.value, 'ru')
const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])

const isComplete = computed(() => currentQuestionIndex.value >= lessonVerbs.value.length)

const handleNext = () => {
  currentQuestionIndex.value++
}
</script>

<template>
  <div class="vocabulary-feature">
    <section class="choose-answer-section">
      <ChooseAnswer v-if="!isComplete && currentQuestion" :key="currentQuestionIndex" :question="currentQuestion"
        :current-index="currentQuestionIndex" :total="lessonVerbs.length" @next="handleNext" />

      <div v-else class="success-message">
        <div class="success-icon">✨</div>
        <h2>Поздравляем!</h2>
        <p>Вы успешно ответили на все {{ lessonVerbs.length }} вопросов урока {{ lessonNumber }}!</p>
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
