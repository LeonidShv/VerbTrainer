<template>
  <el-menu
    :default-active="defaultActive"
    :collapse="collapse"
    class="el-menu-vertical-demo"
    @open="handleOpen"
    @close="handleClose"
    @select="handleSelect"
  >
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
          <el-menu-item v-for="subItem in group.children" :key="subItem.index" :index="subItem.index">
            {{ subItem.label }}
          </el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>

      <!-- Простой пункт меню (без подэлементов) -->
      <el-menu-item v-else :index="item.index" :disabled="item.disabled">
        <el-icon v-if="item.icon">
          <component :is="item.icon" />
        </el-icon>
        <template #title>{{ item.label }}</template>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { ElMenu, ElSubMenu, ElMenuItem, ElMenuItemGroup, ElIcon } from 'element-plus'
import 'element-plus/es/components/menu/style/css'
import 'element-plus/es/components/icon/style/css'

export interface MenuItem {
  index: string
  label: string
  icon?: any
  disabled?: boolean
  children?: MenuItemGroup[]
}

export interface MenuItemGroup {
  index: string
  label: string
  children: MenuItem[]
}

const emit = defineEmits<{
  open: [key: string, keyPath: string[]]
  close: [key: string, keyPath: string[]]
  select: [index: string, indexPath: string[]]
}>()

defineProps({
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

const handleOpen = (key: string, keyPath: string[]) => {
  emit('open', key, keyPath)
}

const handleClose = (key: string, keyPath: string[]) => {
  emit('close', key, keyPath)
}

const handleSelect = (index: string, indexPath: string[]) => {
  emit('select', index, indexPath)
}
</script>

<style scoped>
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}
</style>
