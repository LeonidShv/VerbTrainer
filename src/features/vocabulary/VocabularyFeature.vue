<script setup lang="ts">
import { useCounterStore } from '@/features/vocabulary/store/counter'

const counter = useCounterStore()
</script>

<template>
  <button type="button" @click="counter.increment()">Увеличить счётчик</button>
  <p>Счётчик: {{ counter.count }}</p>
</template>
