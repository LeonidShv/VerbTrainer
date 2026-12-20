<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import VButton from '@/shared/components/button/VButton.vue'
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

const scorePercentage = computed(() => Math.round((correctCountFromStore.value / props.total) * 100))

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
            <div class="card-header">
                <div class="header-content">
                    <h2 v-html="question.text" class="question-text"/>
                    <p class="answer-result-status" :class="{ success: isCorrect, error: !isCorrect }" v-if="isChecked">
                        {{ isCorrect ? 'Okay!' : 'False!' }}
                    </p>
                </div>
                <div class="progress-indicator">{{ currentIndex + 1 }}/{{ total }}</div>
            </div>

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

                <VButton type="primary" block size="large" @click="handleRestart">
                    {{ t('exercise.repeatButton') }}
                </VButton>
            </div>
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

.card-header {
    border-bottom: 2px solid #e8f4fd;
    padding-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
}

.header-content {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    flex: 1;
}

.question-text {
    margin: 0;
    font-size: 20px;
    min-height: 60px;
    font-weight: 400;
    color: #1f2937;
    line-height: 1.5;
}

.question-text b {
    font-weight: 600;
}

.answer-result-status {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
    padding: 6px 12px;
    border-radius: 8px;
    animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    color: white;
}

.answer-result-status.success {
    background-color: #67c23a;
    border: 1px solid #67c23a;
}

.answer-result-status.error {
    background-color: #f56c6c;
    border: 1px solid #f56c6c;
}

.progress-indicator {
    font-size: 14px;
    font-weight: 600;
    color: #666;
    padding: 4px 10px;
    background-color: #f5f7fa;
    border-radius: 6px;
    white-space: nowrap;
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

.success-message {
    padding: 60px 32px;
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
}

.score-value {
    font-size: 32px;
    color: #409eff;
}

.score-percentage {
    font-size: 16px;
    color: #666;
}

.wrong-answers {
    margin-top: 24px;
    padding: 20px;
    background-color: #fef2f2;
    border-radius: 8px;
    overflow-y: auto;
    text-align: left;
    width: 100%;
}

.wrong-answers h3 {
    margin: 0 0 16px 0;
    font-size: 16px;
    color: #1f2937;
    text-align: left;
}

.wrong-item {
    padding: 12px;
    margin-bottom: 12px;
    background-color: white;
    border-left: 3px solid #f56c6c;
    border-radius: 4px;
}

.wrong-item:last-child {
    margin-bottom: 0;
}

.question {
    margin: 0 0 8px 0;
    font-size: 14px;
    color: #333;
    font-weight: 500;
}

.answer-row {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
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

/* Mobile Optimization */
@media (max-width: 768px) {
    .choose-answer-card {
        max-width: 100%;
        margin: 12px;
        padding: 16px;
        gap: 16px;
    }

    .card-header {
        padding-bottom: 12px;
        gap: 4px;
    }

    .header-content {
        gap: 8px;
    }

    .question-text {
        font-size: 16px;
        min-height: 72px;
    }

    .answer-result-status {
        font-size: 13px;
        padding: 4px 8px;
    }

    .progress-indicator {
        font-size: 12px;
        padding: 3px 8px;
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

    .success-message {
        padding: 24px 16px;
        gap: 12px;
    }

    .success-icon {
        font-size: 36px;
    }

    .success-message h2 {
        font-size: 20px;
    }

    .success-message p {
        font-size: 14px;
    }

    .score {
        font-size: 16px;
        margin: 12px 0;
        padding: 12px;
        flex-direction: column;
    }

    .score-value {
        font-size: 24px;
    }

    .score-percentage {
        font-size: 14px;
    }

    .wrong-answers {
        margin-top: 16px;
        padding: 12px;
        max-height: 300px;
    }

    .wrong-answers h3 {
        margin: 0 0 12px 0;
        font-size: 14px;
    }

    .wrong-item {
        padding: 8px;
        margin-bottom: 8px;
    }

    .question {
        margin: 0 0 6px 0;
        font-size: 12px;
    }

    .answer-row {
        gap: 8px;
    }

    .user-answer,
    .correct-answer {
        padding: 4px 8px;
        font-size: 11px;
    }

    :deep(.el-button--large) {
        padding: 8px 16px;
        font-size: 13px;
    }
}

:deep(.el-button--primary) {
    background-color: #409eff;
    border-color: #409eff;
    font-weight: 600;
}

:deep(.el-button--primary:hover) {
    background-color: #66b1ff;
    border-color: #66b1ff;
}

:deep(.el-button--success) {
    background-color: #67c23a;
    border-color: #67c23a;
    font-weight: 600;
}

:deep(.el-button--success:hover) {
    background-color: #85ce61;
    border-color: #85ce61;
}

:deep(.el-button--large) {
    padding: 11px 23px;
    font-size: 15px;
}

:deep(.el-button:disabled) {
    background-color: #c6c6c6;
    border-color: #c6c6c6;
    color: white;
}
</style>
