
<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'

interface Props {
  word: string
  translation: string
  perfekt: string
}

const props = withDefaults(defineProps<Props>(), {
  word: '',
  translation: '',
  perfekt: '',
})

const audioSrc = computed(() => {
  const filename = props.perfekt.replace(/[ ÄäÖöÜüßẞ]/g, '_')

  return `/VerbTrainer/audio/verbsA1/${filename}.wav`
})

const audioExists = ref(false)

onMounted(() => {
  const audio = new Audio(audioSrc.value)

  audio.addEventListener('canplay', () => {
    audioExists.value = true
  }, { once: true })

  audio.addEventListener('error', () => {
    audioExists.value = false
  }, { once: true })

  audio.load()
})

function playAudio() {
  const audio = new Audio(audioSrc.value)
  audio.play()
}
</script>

<template>
  <div class="word-item">
    <div class="word-info">
      <span class="word-original">{{ word }}</span>

      <div class="word-perfekt">
        <span @click="playAudio" class="word-perfekt-text">{{ perfekt }}</span>

        <button
          v-if="audioExists"
          class="audio-button"
          type="button"
          aria-label="Perfekt anhören"
          @click="playAudio"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M11 5L6 9H3V15H6L11 19V5Z"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15.5 8.5C16.4 9.4 17 10.6 17 12C17 13.4 16.4 14.6 15.5 15.5"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>
    </div>

    <span class="word-translation">
      {{ translation }}
    </span>
  </div>
</template>

<style scoped>
.word-item {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 8px;
  border-bottom: 1px solid #eae9ee;
}

.word-perfekt-text {
  min-width: 101px;
  line-height: 26px;
  cursor: pointer;
}

.word-item:last-child {
  border-bottom: none;
}

.word-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.word-original {
  color: #292637;
  font-size: 15px;
  font-weight: 650;
  line-height: 1.3;
}

.word-perfekt {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #9893a3;
  font-size: 12px;
}

.audio-button {
  display: flex;
  align-items: center;
  position: relative;
  z-index: 999;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 5px;
  color: #77718a;
  background: #f3f1f7;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.audio-button:hover {
  color: #6250a4;
  background: #eae5f5;
}

.audio-button svg {
  width: 16px;
  height: 16px;
}

.word-translation {
  flex-shrink: 0;
  color: #625d6d;
  font-size: 13px;
  text-align: right;
}
</style>
