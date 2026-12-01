<template>
  <div class="app">
    <aside class="app-sidebar">
      <VNavigation :items="menuItems" />
    </aside>
    <main class="app-content">
      <header class="content-header">
        <select v-model="locale" class="language-select">
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="uk">Українська</option>
          <option value="de">Deutsch</option>
        </select>
      </header>
      <div class="content-body">
        <RouterView />
      </div>
      <footer class="content-footer">
        <div class="footer-content">
          <p class="footer-text">
            Web developer - <a href="https://github.com/LeonidShv" target="_blank" rel="noopener noreferrer">Leonid Shvab</a>
          </p>
        </div>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import { Notebook, Menu as IconMenu } from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'
import VNavigation from '@/shared/components/navigation/VNavigation.vue'
import { verbsA1 } from '@/shared/constants/verbsA1.ts'
import { useLessonMenuItems } from '@/shared/composables/useLessonMenuItems'
import type { MenuItem } from '@/shared/components/navigation/VMenu.vue'

const { locale, t } = useI18n()
const { lessonMenuItems } = useLessonMenuItems(verbsA1)

const menuItems = computed<MenuItem[]>(() => [
  {
    index: '1',
    label: t('menu.irregularVerbsA1'),
    icon: Notebook,
    children: [
      {
        index: 'lessons',
        label: t('menu.lessons'),
        children: lessonMenuItems.value,
      },
    ],
  },
  {
    index: '2',
    label: t('menu.articlesA1'),
    icon: IconMenu,
    disabled: true,
  },
])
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
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.language-select {
  padding: 8px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  background-color: #fff;
  transition: border-color 0.3s;
  margin-left: auto;
}

.language-select:hover {
  border-color: #409eff;
}

.language-select:focus {
  outline: none;
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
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
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.footer-content {
  margin-left: auto;
}

.footer-text {
  margin: 0;
  font-size: 13px;
  color: #666;
  white-space: nowrap;
}

.footer-text a {
  color: #409eff;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-text a:hover {
  color: #66b1ff;
  text-decoration: underline;
}

/* Mobile Optimization */
@media (max-width: 768px) {
  .content-header {
    min-height: 50px;
    padding: 0 12px;
  }

  .language-select {
    padding: 6px 10px;
    font-size: 12px;
  }

  .content-body {
    padding: 12px;
  }

  .content-footer {
    min-height: 50px;
    padding: 0 12px;
  }

  .footer-text {
    font-size: 11px;
  }
}
</style>
