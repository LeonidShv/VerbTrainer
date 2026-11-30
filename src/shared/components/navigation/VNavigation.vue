<template>
  <div class="navigation-feature">
    <VMenuToggle v-model="isCollapse" />
    <VMenu
      :items="items"
      :collapse="isCollapse"
      default-active="2"
      @open="handleOpen"
      @close="handleClose"
      @select="handleSelect"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { PropType } from 'vue'
import VMenu from '@/shared/components/navigation/VMenu.vue'
import VMenuToggle from '@/shared/components/navigation/VMenuToggle.vue'
import type { MenuItem } from '@/shared/components/navigation/VMenu.vue'

defineProps({
  items: {
    type: Array as PropType<MenuItem[]>,
    required: true,
  },
})

const isCollapse = ref(true)

const handleOpen = (key: string, keyPath: string[]) => {
  console.log('Menu opened:', key, keyPath)
}

const handleClose = (key: string, keyPath: string[]) => {
  console.log('Menu closed:', key, keyPath)
}

const handleSelect = (index: string, indexPath: string[]) => {
  console.log('Menu item selected:', index, indexPath)
}
</script>

<style scoped>
.navigation-feature {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>





