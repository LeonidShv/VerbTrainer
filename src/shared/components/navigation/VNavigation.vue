<template>
  <div class="navigation-feature" :class="{ 'mobile-overlay': isMobile && !isCollapse }">
    <div class="navigation-header">
      <div class="logo" :class="{ 'logo-сollapse': isCollapse }">
        {{ isCollapse ? 'D' : 'LernDeutsch' }}
      </div>
    </div>
    <VMenu :items="items" :collapse="isCollapse" :default-active="activeMenuIndex" @open="handleOpen"
      @close="handleClose" @select="handleSelect" @toggle="handleToggle" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PropType } from 'vue'
import { useRoute } from 'vue-router'

import 'element-plus/es/components/icon/style/css'
import VMenu from '@/shared/components/navigation/VMenu.vue'
import type { MenuItem } from '@/shared/components/navigation/VMenu.vue'
import { useIsMobile } from '@/shared/composables/useIsMobile'

defineProps({
  items: {
    type: Array as PropType<MenuItem[]>,
    required: true,
  },
})

const route = useRoute()
const { isMobile } = useIsMobile()
const userPreference = ref<boolean | null>(null)

const isCollapse = computed(() => {
  if (userPreference.value !== null) {
    return userPreference.value
  }
  return isMobile.value
})

const activeMenuIndex = computed(() => {
  if (route.params.lesson) {
    return `1-${route.params.lesson}`
  }
  return '1-1'
})

const handleOpen = (key: string, keyPath: string[]) => {
  console.log('Menu opened:', key, keyPath)
}

const handleClose = (key: string, keyPath: string[]) => {
  console.log('Menu closed:', key, keyPath)
}

const handleSelect = (index: string, indexPath: string[]) => {
  console.log('Menu item selected:', index, indexPath)
}

const handleToggle = () => {
  userPreference.value = !isCollapse.value
}
</script>

<style scoped>
.navigation-feature {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background: #fff;
  transition: all 0.3s ease-in-out;
}

.navigation-feature.mobile-overlay {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 999;
  width: auto;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
}

.navigation-header {
  display: flex;
  align-items: center;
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
