<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ChooseAnswer from '@/features/vocabulary/components/ChooseAnswer.vue'
import VButton from '@/shared/components/button/VButton.vue'
import { verbsA1 } from '@/shared/constants/verbsA1.ts'
import { getVocabularyQuestions, getPerfectFormQuestions, getVocabularyByLesson } from '@/features/vocabulary/helpers'

const route = useRoute()
const { locale, t } = useI18n()
const currentTranslationIndex = ref(0)
const currentPerfectIndex = ref(0)

const lessonNumber = computed(() => {
  const lesson = Number(route.params.lesson) || 1
  return Math.max(1, lesson)
})

const lessonVerbs = computed(() => getVocabularyByLesson(verbsA1, lessonNumber.value))

const translationQuestions = computed(() =>
  getVocabularyQuestions(
    lessonVerbs.value,
    locale.value,
    t('vocabulary.translationQuestion'),
  ),
)

const perfectQuestions = computed(() =>
  getPerfectFormQuestions(
    lessonVerbs.value,
    t('vocabulary.perfectFormQuestion'),
  ),
)

const currentQuestion = computed(() => translationQuestions.value[currentTranslationIndex.value])
const currentPerfectQuestion = computed(() => perfectQuestions.value[currentPerfectIndex.value])

const isComplete = computed(() => currentTranslationIndex.value >= lessonVerbs.value.length && currentPerfectIndex.value >= lessonVerbs.value.length)

const handleTranslationNext = () => {
  currentTranslationIndex.value++
}

const handlePerfectNext = () => {
  currentPerfectIndex.value++
}
</script>

<template>
  <div class="vocabulary-feature">
    <section class="choose-answer-section">
      <div v-if="!isComplete && currentQuestion && currentPerfectQuestion" class="cards-grid">
        <ChooseAnswer 
          :key="`translation-${currentTranslationIndex}`"
          :question="currentQuestion"
          :current-index="currentTranslationIndex" 
          :total="lessonVerbs.length" 
          @next="handleTranslationNext" 
        />
        <ChooseAnswer 
          :key="`perfect-${currentPerfectIndex}`"
          :question="currentPerfectQuestion"
          :current-index="currentPerfectIndex" 
          :total="lessonVerbs.length" 
          @next="handlePerfectNext" 
        />
      </div>

      <div v-else class="success-message">
        <div class="success-icon">✨</div>
        <h2>Поздравляем!</h2>
        <p>Вы ответили на {{ lessonVerbs.length * 2 }} вопросов урока {{ lessonNumber }}!</p>
        <VButton type="primary" @click="() => { currentTranslationIndex = 0; currentPerfectIndex = 0 }"> Начать заново </VButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vocabulary-feature {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.choose-answer-section {
  width: 100%;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(540px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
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

@media (max-width: 1200px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>
