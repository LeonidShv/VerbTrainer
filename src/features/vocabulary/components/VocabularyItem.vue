
<script setup lang="ts">
interface Props {
  word: string
  translation: string
  perfekt: string
}

withDefaults(defineProps<Props>(), {
  word: '',
  translation: '',
  perfekt: '',
})
</script>


<template>
  <div class="word-item">
    <div class="word-info">
      <span class="word-original">{{ word }}</span>
      <span class="word-perfekt">{{ perfekt }}</span>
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
