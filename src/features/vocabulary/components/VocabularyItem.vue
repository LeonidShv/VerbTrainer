
<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'

interface Props {
  word: string
  translation: string
  perfekt: string
}

const props =withDefaults(defineProps<Props>(), {
  word: '',
  translation: '',
  perfekt: '',
})

const audioSrc = computed(() => {
  const filename = props.perfekt.replace(/[ ÄäÖöÜüßẞ]/g, '_')

  return `/VerbTrainer/audio/${filename}.wav`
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
</script>


<template>
  <div class="word-item">
    <div class="word-info">
      <span class="word-original">{{ word }}</span>
      <span class="word-perfekt">{{ perfekt }}</span>
       <audio v-if="audioExists" :src="audioSrc" controls preload="none" />
    </div>

    <span class="word-translation">
      {{ translation }}
    </span>
  </div>
</template>

<style scoped>
.word-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 4px;
  border-bottom: 1px solid #eae9ee;
}

.word-item:last-child {
  border-bottom: none;
}

.word-index {
  width: 20px;
  flex-shrink: 0;
  color: #aaa5b5;
  font-size: 12px;
}

.word-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.word-original {
  color: #292637;
  font-size: 14px;
  font-weight: 650;
}

.word-perfekt {
  color: #9893a3;
  font-size: 12px;
}

.word-translation {
  color: #625d6d;
  font-size: 13px;
  text-align: right;
}
</style>
