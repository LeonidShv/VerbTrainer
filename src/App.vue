<template>
  <div class="app">
    <aside class="app-sidebar">
      <VNavigation :items="menuItems" />
    </aside>
    <main class="app-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Location, Menu as IconMenu, Document, Setting } from '@element-plus/icons-vue'
import VNavigation from '@/shared/components/navigation/VNavigation.vue'
import type { MenuItem } from '@/shared/components/navigation/VMenu.vue'

const menuItems: MenuItem[] = [
  {
    index: '1',
    label: 'Navigator One',
    icon: Location,
    children: [
      {
        index: '1-1',
        label: 'Group One',
        children: [
          { index: '1-1-1', label: 'item one' },
          { index: '1-1-2', label: 'item two' },
        ],
      },
      {
        index: '1-2',
        label: 'Group Two',
        children: [{ index: '1-2-1', label: 'item three' }],
      },
    ],
  },
  {
    index: '2',
    label: 'Navigator Two',
    icon: IconMenu,
  },
  {
    index: '3',
    label: 'Navigator Three',
    icon: Document,
    disabled: true,
  },
  {
    index: '4',
    label: 'Navigator Four',
    icon: Setting,
  },
]
</script>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
}

.app-sidebar {
  width: 250px;
  border-right: 1px solid #f0f0f0;
  overflow-y: auto;
}

.app-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}
</style>


