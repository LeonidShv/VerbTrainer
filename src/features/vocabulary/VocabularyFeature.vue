<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ChooseAnswer from '@/features/vocabulary/components/ChooseAnswer.vue'
import VocabularyItem from '@/features/vocabulary/components/VocabularyItem.vue'
import { useVocabularyStore } from '@/features/vocabulary/store/vocabulary'
import { verbsA1 } from '@/shared/constants/verbsA1.ts'
import { getVocabularyQuestions, getPerfectFormQuestions, getVocabularyByLesson } from '@/features/vocabulary/helpers'

const route = useRoute()
const { locale, t } = useI18n()
const vocabularyStore = useVocabularyStore()
const currentTranslationIndex = ref(0)
const currentPerfectIndex = ref(0)

const lessonNumber = computed(() => {
  const lesson = Number(route.params.lesson) || 1
  return Math.max(1, lesson)
})

watch(lessonNumber, () => {
  vocabularyStore.clearAllResults()
  currentTranslationIndex.value = 0
  currentPerfectIndex.value = 0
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

const currentTranslationQuestion = computed(() => translationQuestions.value[currentTranslationIndex.value]!)
const currentPerfectQuestion = computed(() => perfectQuestions.value[currentPerfectIndex.value]!)

const handleTranslationNext = () => {
  currentTranslationIndex.value++
}

const handlePerfectNext = () => {
  currentPerfectIndex.value++
}

const handleTranslationRestart = () => {
  currentTranslationIndex.value = 0
}

const handlePerfectRestart = () => {
  currentPerfectIndex.value = 0
}
</script>

<template>
  <div class="vocabulary-feature">
    <section class="choose-answer-section">
      <div class="word-list">
        <VocabularyItem 
          v-for="(verb, index) in translationQuestions"
          :key="`word-example-${index}`"
          :word="verb.infinitive"
          :translation="verb.correctAnswerId"
          :perfekt="verb.perfect"
        />
      </div>

      <div class="cards-grid">
        <ChooseAnswer 
          :key="`translation-${currentTranslationIndex}`"
          :question="currentTranslationQuestion"
          :current-index="currentTranslationIndex" 
          :total="lessonVerbs.length"
          type="translation"
          @next="handleTranslationNext"
          @restart="handleTranslationRestart"
        />
        <ChooseAnswer 
          :key="`perfect-${currentPerfectIndex}`"
          :question="currentPerfectQuestion"
          :current-index="currentPerfectIndex" 
          :total="lessonVerbs.length"
          type="perfect"
          @next="handlePerfectNext"
          @restart="handlePerfectRestart"
        />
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
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .vocabulary-feature {
    gap: 16px;
  }
}

.word-list {
  display: flex;
  flex-direction: column;
  margin: 16px 0 32px;
}
</style>
