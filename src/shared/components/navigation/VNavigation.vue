<template>
  <div class="navigation-feature">
    <div class="navigation-header">
      <div class="logo" :class="{ 'logo-сollapse': isCollapse }">
        {{ isCollapse ? 'D' : 'LernDeutsch' }}
      </div>
    </div>
    <VMenu :items="items" :collapse="isCollapse" default-active="2" @open="handleOpen" @close="handleClose"
      @select="handleSelect" @toggle="isCollapse = !isCollapse" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { PropType } from 'vue'

import 'element-plus/es/components/icon/style/css'
import VMenu from '@/shared/components/navigation/VMenu.vue'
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
  height: 100%;
  width: 100%;
  background: #fff;
}

.navigation-header {
  display: flex;
  align-items: center;
  /* justify-content: space-between; */
  height: 60px;
  padding: 0 10px;
  border-bottom: 1px solid #f0f0f0;
  flex-shrink: 0;
  transition: all 0.3s ease-in-out;
}

.logo {
  flex: 1;
  font-size: 18px;
  font-weight: 700;
  color: #409eff;
  transition: opacity 0.3s, width 0.3s;
  overflow: hidden;
  white-space: nowrap;
}

.logo-сollapse {
  font-size: 24px;
  padding-left: 16px;
}
</style>
