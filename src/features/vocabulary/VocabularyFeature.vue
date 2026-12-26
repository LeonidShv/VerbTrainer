<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ChooseAnswer from '@/features/vocabulary/components/ChooseAnswer.vue'
import VocabularyItem from '@/features/vocabulary/components/VocabularyItem.vue'
import { useVocabularyStore } from '@/features/vocabulary/store/vocabulary'
import { verbsA1 } from '@/shared/constants/verbsA1.ts'
import { getVocabularyQuestions, getPerfectFormQuestions, getVocabularyByLesson } from '@/features/vocabulary/helpers'
import { useLessonMenuItems } from '@/shared/composables/useLessonMenuItems'
import VButton from '@/shared/components/button/VButton.vue'
import ListenAndWriteExercise from '@/features/vocabulary/components/ListenAndWriteExercise.vue'

const route = useRoute()
const router = useRouter()
const { locale, t } = useI18n()
const vocabularyStore = useVocabularyStore()
const currentTranslationIndex = ref(0)
const currentPerfectIndex = ref(0)
const currentAudioQuestionIndex = ref(0)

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
const currentAudioQuestion = computed(() => perfectQuestions.value[currentAudioQuestionIndex.value]!)


const handleTranslationNext = () => {
  currentTranslationIndex.value++
}

const handlePerfectNext = () => {
  currentPerfectIndex.value++
}

const handleListenAndWriteNext = () => {
  currentAudioQuestionIndex.value++
}

const handleListenAndWriteRestart = () => {
  currentAudioQuestionIndex.value = 0
}

const handleTranslationRestart = () => {
  currentTranslationIndex.value = 0
}

const handlePerfectRestart = () => {
  currentPerfectIndex.value = 0
}

const { lessonMenuItems } = useLessonMenuItems(verbsA1)

const nextLesson = computed(() => {
  return lessonNumber.value + 1
})

const isLastLesson = computed(() => !lessonMenuItems.value.find(lesson => lesson.lessonNum === nextLesson.value))

const goToNextLesson = async () => {
  await router.push(`/unregel-verben-a1/${nextLesson.value}`)
  window.scrollTo({
    top: 0 
  })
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

        <ListenAndWriteExercise
          :questionText="t('vocabulary.writeWhatYouHear')"
          :correct-answer="currentAudioQuestion.correctAnswerId"
          :current-index="currentAudioQuestionIndex"
          :total="lessonVerbs.length"
          @next="handleListenAndWriteNext"
          @restart="handleListenAndWriteRestart"
      />
      </div>

      <VButton
        v-if="!isLastLesson"
        type="primary"
        block
        size="large"
        @click="goToNextLesson"
        class="vocabluary__btn-next-lesson"
      >
        {{ t('common.nextLesson') }}
      </VButton>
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
  /* TODO: dry #2 */
  display: flex;
  flex-direction: column;
  margin: 20px auto;
  max-width: 540px;
  padding: 32px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fbff 100%);
  border-radius: 16px;
  box-shadow:
      0 8px 32px rgba(0, 0, 0, 0.08),
      0 2px 8px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(64, 158, 255, 0.1);
}

.vocabluary__btn-next-lesson {
  display: flex;
  margin-left: auto;
  margin-top: 40px;
}
</style>
