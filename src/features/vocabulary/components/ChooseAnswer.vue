<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import VButton from '@/shared/components/button/VButton.vue'
import ChooseAnswerStatus from '@/features/vocabulary/components/ChooseAnswerStatus.vue'
import ChooseAnswerCompleted from '@/features/vocabulary/components/ChooseAnswerCompleted.vue'
import { useVocabularyStore, type WrongAnswer } from '@/features/vocabulary/store/vocabulary'

export interface Question {
    text: string
    answers: string[]
    correctAnswerId: string
    perfect: string
    infinitive: string
}

interface Props {
    question: Question
    currentIndex?: number
    total?: number
    type?: 'translation' | 'perfect'
}

const props = withDefaults(defineProps<Props>(), {
    currentIndex: 0,
    total: 1,
    type: 'translation',
})

const emit = defineEmits<{
    next: []
    restart: []
}>()

const { t } = useI18n()
const vocabularyStore = useVocabularyStore()

const selectedAnswer = ref<string | null>(null)
const isChecked = ref(false)
const isCorrect = ref(false)
const isExerciseComplete = ref(false)

const isLastExercise = computed(() => props.currentIndex + 1 >= props.total)

const wrongAnswersFromStore = computed(() => vocabularyStore.wrongAnswers[props.type])

const correctCountFromStore = computed(() => vocabularyStore.correctCount[props.type])

const selectAnswer = (value: string) => {
    if (!isChecked.value) {
        selectedAnswer.value = value
    }
}

const checkAnswer = () => {
    isChecked.value = true
    isCorrect.value = selectedAnswer.value === props.question.correctAnswerId

    if (!isCorrect.value) {
        const wrongAnswer: WrongAnswer = {
            question: props.question.text,
            userAnswer: selectedAnswer.value!,
            correctAnswer: props.question.correctAnswerId,
        }
        vocabularyStore.addWrongAnswer(props.type, wrongAnswer)
    } else {
        vocabularyStore.incrementCorrectCount(props.type)
    }
}

const handleNext = () => {
    if (isLastExercise.value) {
        isExerciseComplete.value = true
    } else {
        selectedAnswer.value = null
        isChecked.value = false
        isCorrect.value = false
        emit('next')
    }
}

const handleRestart = () => {
    selectedAnswer.value = null
    isChecked.value = false
    isCorrect.value = false
    isExerciseComplete.value = false
    vocabularyStore.clearResults(props.type)
    emit('restart')
}
</script>

<template>
    <div class="choose-answer-card">
        <template v-if="!isExerciseComplete">
            <ChooseAnswerStatus
                :questionText="question.text"
                :isCorrect="isCorrect"
                :isChecked="isChecked"
                :currentIndex="currentIndex"
                :total="total"
            />

            <div class="card-content">
                <div class="answers-list">
                    <button v-for="answer in props.question.answers" :key="answer" class="answer-btn" :class="{
                        selected: selectedAnswer === answer,
                        correct: isChecked && answer === props.question.correctAnswerId,
                        incorrect: isChecked && selectedAnswer === answer && !isCorrect,
                    }" @click="selectAnswer(answer)" :disabled="isChecked">
                        {{ answer }}
                    </button>
                </div>
            </div>

            <div class="card-footer">
                <VButton v-if="!isChecked" type="primary" block size="large" :disabled="selectedAnswer === null"
                    @click="checkAnswer">
                    {{ t('buttons.checkAnswer') }}
                </VButton>
                <VButton v-else type="primary" block size="large" @click="handleNext">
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
.choose-answer-card {
    /* TODO: dry #2 */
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
}

.card-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.answers-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.answer-btn {
    padding: 14px 18px;
    background-color: #f5f7fa;
    border: 2px solid #d9d9d9;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 500;
    color: #333;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    text-align: left;
    font-family: inherit;
}

.answer-btn:hover:not(:disabled) {
    border-color: #409eff;
    background-color: #f0f9ff;
    color: #409eff;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.15);
}

.answer-btn.selected {
    background-color: #409eff;
    color: white;
    border-color: #409eff;
    box-shadow: 0 6px 20px rgba(64, 158, 255, 0.35);

    &:hover {
        color: #fff;
    }
}

.answer-btn.selected:hover:not(:disabled) {
    background-color: #409eff;
    border-color: #409eff;
    box-shadow: 0 10px 32px rgba(64, 158, 255, 0.5);
}

.answer-btn.correct {
    background-color: #67c23a;
    color: white;
    border-color: #67c23a;
    box-shadow: 0 6px 20px rgba(103, 194, 58, 0.35);
}

.answer-btn.correct:hover:not(:disabled) {
    background-color: #67c23a;
    border-color: #67c23a;
    box-shadow: 0 10px 32px rgba(103, 194, 58, 0.5);
}

.answer-btn.incorrect {
    background-color: #f56c6c;
    color: white;
    border-color: #f56c6c;
    box-shadow: 0 6px 20px rgba(245, 108, 108, 0.35);
}

.answer-btn.incorrect:hover:not(:disabled) {
    background-color: #f56c6c;
    border-color: #f56c6c;
    box-shadow: 0 10px 32px rgba(245, 108, 108, 0.5);
}

.answer-btn:disabled {
    cursor: not-allowed;
    opacity: 0.6;
}

.card-footer {
    padding-top: 20px;
    border-top: 2px solid #e8f4fd;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(12px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

/* Mobile Optimization */
@media (max-width: 768px) {
    .choose-answer-card {
        max-width: 100%;
        margin: 12px;
        padding: 16px;
        gap: 16px;
    }

    .card-content {
        gap: 8px;
    }

    .answers-list {
        gap: 8px;
    }

    .answer-btn {
        padding: 10px 12px;
        border-radius: 8px;
    }

    .card-footer {
        padding-top: 12px;
        gap: 12px;
    }
}
</style>
