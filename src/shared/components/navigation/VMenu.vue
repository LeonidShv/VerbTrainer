<template>
  <el-menu :default-active="defaultActive" :collapse="collapse" :default-openeds="defaultOpenedGroups"
    class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose" @select="handleSelect">
    <el-menu-item index="toggle-menu-item" class="toggle-menu-item toggle-menu-item-collapse">
      <button class="menu-toggle" @click="emit('toggle')" :title="collapse ? 'Expand' : 'Collapse'">
        <el-icon class="toggle-icon">
          <ArrowRight v-if="collapse" />
          <ArrowLeft v-else />
        </el-icon>
      </button>
    </el-menu-item>

    <template v-for="item in items" :key="item.index">
      <!-- Меню с подэлементами (имеет children) -->
      <el-sub-menu v-if="item.children && item.children.length > 0" :index="item.index">
        <template #title>
          <el-icon v-if="item.icon">
            <component :is="item.icon" />
          </el-icon>
          <span>{{ item.label }}</span>
        </template>

        <!-- Группы меню -->
        <el-menu-item-group v-for="group in item.children" :key="group.index" :title="group.label">
          <el-menu-item v-for="subItem in group.children" :key="subItem.index" :index="subItem.index" @click="handleMenuItemClick(subItem.link)">
            <span class="menu-item--important" v-if="subItem.lessonNum != null && subItem.lessonNum < 5">&#9733;</span>
            <router-link v-if="subItem.link" :to="subItem.link" class="menu-link">
              {{ subItem.label }}
            </router-link>
            <span v-else>{{ subItem.label }}</span>
          </el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>

      <!-- Простой пункт меню (без подэлементов) -->
      <el-menu-item v-else :index="item.index" :disabled="item.disabled">
        <el-icon v-if="item.icon">
          <component :is="item.icon" />
        </el-icon>
        <template #title>
          <router-link v-if="item.link && !item.disabled" :to="item.link" class="menu-link">
            {{ item.label }}
          </router-link>
          <span v-else>{{ item.label }}</span>
        </template>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue'
import { ElMenu, ElSubMenu, ElMenuItem, ElMenuItemGroup, ElIcon } from 'element-plus'
import { useWindowSize } from '@vueuse/core'
import 'element-plus/es/components/menu/style/css'
import 'element-plus/es/components/icon/style/css'

const { width } = useWindowSize()
const router = useRouter()
const MOBILE_BREAKPOINT = 768

export interface MenuItem {
  index: string
  label: string
  icon?: any
  disabled?: boolean
  link?: string
  children?: MenuItemGroup[]
  lessonNum?: number
}

export interface MenuItemGroup {
  index: string
  label: string
  link?: string
  children: MenuItem[]
}

const emit = defineEmits<{
  open: [key: string, keyPath: string[]]
  close: [key: string, keyPath: string[]]
  select: [index: string, indexPath: string[]]
  toggle: []
}>()

const props = defineProps({
  items: {
    type: Array as PropType<MenuItem[]>,
    default: () => [],
  },
  defaultActive: {
    type: String,
    default: '',
  },
  collapse: {
    type: Boolean,
    default: false,
  },
})

const isMobile = computed(() => width.value < MOBILE_BREAKPOINT)

// На десктопе открываем первую el-menu-item-group по умолчанию
const defaultOpenedGroups = computed(() => {
  if (isMobile.value) return []
  
  const firstItem = props.items.find(item => item.children && item.children.length > 0)
  if (!firstItem) return []
  
  return [firstItem.index]
})

const handleOpen = (key: string, keyPath: string[]) => {
  emit('open', key, keyPath)
}

const handleClose = (key: string, keyPath: string[]) => {
  emit('close', key, keyPath)
}

const handleSelect = (index: string, indexPath: string[]) => {
  emit('select', index, indexPath)
}

const handleMenuItemClick = (link: string | undefined) => {
  if (link) {
    router.push(link)
  }
}


</script>

<style scoped>
.el-menu-vertical-demo {
  height: 100%;
  /* border: none; */
  flex: 1;
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 100%;
  min-height: auto;
}

.menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  width: 63px;
  height: 32px;
  border: 0;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  flex-shrink: 0;
}

.menu-toggle:hover {
  border-color: #409eff;
  color: #409eff;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.toggle-icon {
  font-size: 18px;
}

.toggle-menu-item {
  height: 40px !important;
  background: transparent !important;
  padding: 0;
}

.toggle-menu-item :deep(.el-menu-item__title) {
  margin: 0 !important;
  padding: 0 !important;
}

.toggle-menu-item:hover {
  background: transparent !important;
}

.menu-link {
  color: inherit;
  text-decoration: none;
  pointer-events: none;
}

.menu-link:hover {
  color: inherit;
}

/* Mobile Optimization */
@media (max-width: 768px) {
  .toggle-icon {
    font-size: 16px;
  }

  .toggle-menu-item {
    height: 36px !important;
  }

  :deep(.el-menu-item-group__title) {
    padding: 8px 12px !important;
    font-size: 12px !important;
  }

  :deep(.el-menu--vertical) {
    font-size: 13px !important;
  }
}

.menu-item--important {
  position: absolute;
  left: 23px;
  color: #f6c843;
}

.el-menu-item.is-active .menu-item--important {
  color: #409eff;
}

.el-menu--popup .menu-item--important {
  left: 4px;
}
</style>
