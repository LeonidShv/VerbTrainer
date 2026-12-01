<template>
  <div class="app">
    <aside class="app-sidebar">
      <VNavigation :items="menuItems" />
    </aside>
    <main class="app-content">
      <header class="content-header"></header>
      <div class="content-body">
        <RouterView />
      </div>
      <footer class="content-footer"></footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Location, Menu as IconMenu } from '@element-plus/icons-vue'
import VNavigation from '@/shared/components/navigation/VNavigation.vue'
import { verbsA1 } from '@/shared/constants/verbsA1.ts'
import { useLessonMenuItems } from '@/shared/composables/useLessonMenuItems'
import type { MenuItem } from '@/shared/components/navigation/VMenu.vue'

const { lessonMenuItems } = useLessonMenuItems(verbsA1)

const menuItems: MenuItem[] = [
  {
    index: '1',
    label: 'Unregel Verben - A1',
    icon: Location,
    children: [
      {
        index: 'lessons',
        label: 'Уроки',
        children: lessonMenuItems.value,
      },
    ],
  },
  {
    index: '2',
    label: 'Artikles - A1',
    icon: IconMenu,
    disabled: true,
  },
]
</script>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
}

.app-sidebar {
  /* overflow: hidden; */
}

.app-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 100vh;
  padding: 0;
  margin: 0;
}

.content-header {
  min-height: 60px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  flex-shrink: 0;
}

.content-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.content-footer {
  min-height: 60px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 -1px 3px rgba(0, 0, 0, 0.05);
  flex-shrink: 0;
}
</style>
