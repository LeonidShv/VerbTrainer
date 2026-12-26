<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import VButton from '@/shared/components/button/VButton.vue'
import ChooseAnswerStatus from '@/features/vocabulary/components/ChooseAnswerStatus.vue'
import ChooseAnswerCompleted from '@/features/vocabulary/components/ChooseAnswerCompleted.vue'
import { useVocabularyStore, type WrongAnswer } from '@/features/vocabulary/store/vocabulary'
import { useI18n } from 'vue-i18n'

interface Props {
  questionText: string
  correctAnswer: string
  currentIndex?: number
  total?: number
}

const props = withDefaults(defineProps<Props>(), {
  currentIndex: 0,
  total: 1,
  questionText: '',
  correctAnswer: '',
})

const emit = defineEmits<{
  next: []
  restart: []
}>()

const { t } = useI18n()
const vocabularyStore = useVocabularyStore()
const wrongAnswersFromStore = computed(() => vocabularyStore.wrongAnswers['audio'])
const correctCountFromStore = computed(() => vocabularyStore.correctCount['audio'])

const userAnswer = ref('')
const isChecked = ref(false)
const isCorrect = ref(false)
const isExerciseComplete = ref(false)

const isLastExercise = computed(() => props.currentIndex + 1 >= props.total)

const normalizedAnswer = computed(() =>
  userAnswer.value.trim().toLowerCase()
)

const normalizedCorrectAnswer = computed(() =>
  props.correctAnswer.trim().toLowerCase()
)

const checkAnswer = () => {
  isChecked.value = true
  isCorrect.value = normalizedAnswer.value === normalizedCorrectAnswer.value

  if (!isCorrect.value) {
    const wrongAnswer: WrongAnswer = {
      question: props.questionText,
      userAnswer: normalizedAnswer.value!,
      correctAnswer: normalizedCorrectAnswer.value,
    }
    vocabularyStore.addWrongAnswer('audio', wrongAnswer)
  } else {
    vocabularyStore.incrementCorrectCount('audio')
  }
}

const handleNext = () => {
  if (isLastExercise.value) {
    isExerciseComplete.value = true
  } else {
    userAnswer.value = ''
    isChecked.value = false
    isCorrect.value = false
    emit('next')
  }
}

const handleRestart = () => {
  userAnswer.value = ''
  isChecked.value = false
  isCorrect.value = false
  isExerciseComplete.value = false
  vocabularyStore.clearResults('audio')
  emit('restart')
}

const audioSrc = computed(() => {
  const filename = props.correctAnswer.replace(/[ ÄäÖöÜüßẞ]/g, '_')

  return `/VerbTrainer/audio/verbsA1/${filename}.wav`
})
</script>

<template>
  <div class="listen-write-card">
    <template v-if="!isExerciseComplete">
      <ChooseAnswerStatus
        :questionText="questionText"
        :isCorrect="isCorrect"
        :isChecked="isChecked"
        :currentIndex="currentIndex"
        :total="total"
      />

      <div class="card-content">
        <div class="audio-player">
          <audio ref="audioElement" :src="audioSrc" preload="none" />

          <button class="audio-btn" type="button" @click="($refs.audioElement as HTMLAudioElement)?.play()">
            <span class="audio-icon">▶</span>
            <span>
              {{ t('vocabulary.listenToAudio') }}
            </span>
          </button>

          <p class="audio-hint">
            {{ t('vocabulary.listenCarefullyAndWrite') }}
          </p>
        </div>

        <div class="answer-field">
          <label for="listen-answer">
            {{ t('vocabulary.yourAnswer') }}
          </label>

          <input 
            id="listen-answer" 
            v-model="userAnswer" 
            type="text" 
            :placeholder="t('vocabulary.typeWhatYouHear')"
            :disabled="isChecked" 
            :class="{
              correct: isChecked && isCorrect,
              incorrect: isChecked && !isCorrect,
            }" 
            @keyup.enter="!isChecked && checkAnswer()" 
          />

          <p v-if="isChecked && !isCorrect" class="correct-answer">
            {{ t('vocabulary.correctAnswer') }} <strong>{{ correctAnswer }}</strong>
          </p>
        </div>
      </div>

      <div class="card-footer">
        <VButton 
          v-if="!isChecked" 
          type="primary"
          block 
          size="large" 
          :disabled="!userAnswer.trim()" 
          @click="checkAnswer"
        >
          {{ t('buttons.checkAnswer') }}
        </VButton>

        <VButton 
          v-else 
          type="primary" 
          block 
          size="large" 
          @click="handleNext"
        >
          {{ isLastExercise ? t('buttons.finish') : t('buttons.next') }}
        </VButton>
      </div>
    </template>
    <template v-else>
      <ChooseAnswerCompleted 
        :correctCountFromStore="correctCountFromStore" 
        :total="total"
        :wrongAnswersFromStore="wrongAnswersFromStore || []" 
        @handleRestart="handleRestart" 
      />
    </template>
  </div>
</template>

<style scoped>
.listen-write-card {
  max-width: 540px;
  margin: 20px auto;
  padding: 32px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fbff 100%);
  border-radius: 16px;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.08),
    0 2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  gap: 28px;
  border: 1px solid rgba(64, 158, 255, 0.1);

  :deep(.question-text) {
    min-height: 22px;
  }
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.audio-player {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 28px 16px;
  background: #f0f9ff;
  border: 1px solid #d9ecff;
  border-radius: 12px;
}

.audio-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 28px;
  border: none;
  border-radius: 12px;
  background: #409eff;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.audio-btn:hover {
  background: #66b1ff;
  transform: translateY(-2px);
}

.audio-icon {
  font-size: 18px;
}

.audio-hint {
  margin: 0;
  color: #64748b;
  font-size: 13px;
  text-align: center;
}

.answer-field {
  display: flex;
  flex-direction: column;
  min-height: 96px;
}

.answer-field label {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
  display: block;
}

.answer-field input {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 16px;
  border: 2px solid #d9d9d9;
  border-radius: 10px;
  background: #f5f7fa;
  font-size: 16px;
  font-family: inherit;
  outline: none;
  transition: all 0.2s ease;
}

.answer-field input:focus {
  border-color: #409eff;
  background: white;
}

.answer-field input.correct {
  border-color: #67c23a;
  background: #f0f9eb;
}

.answer-field input.incorrect {
  border-color: #f56c6c;
  background: #fef0f0;
}

.correct-answer {
  color: #67c23a;
  font-size: 14px;
  margin-top: auto;
}

.card-footer {
  padding-top: 20px;
  border-top: 2px solid #e8f4fd;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

@media (max-width: 768px) {
  .listen-write-card {
    max-width: 100%;
    margin: 12px;
    padding: 16px;
    gap: 16px;
  }

  .card-content {
    gap: 20px;
  }

  .audio-player {
    padding: 20px 12px;
  }

  .audio-btn {
    padding: 12px 20px;
    font-size: 14px;
  }

  .card-footer {
    padding-top: 12px;
  }
}
</style>
