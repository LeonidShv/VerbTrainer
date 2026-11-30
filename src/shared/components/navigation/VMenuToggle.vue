<template>
  <button class="menu-toggle" @click="toggle" :title="collapse ? 'Expand' : 'Collapse'">
    <el-icon class="toggle-icon">
      <ArrowRight v-if="collapse" />
      <ArrowLeft v-else />
    </el-icon>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue'
import { ElIcon } from 'element-plus'
import 'element-plus/es/components/icon/style/css'

interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const collapse = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const toggle = () => {
  collapse.value = !collapse.value
}
</script>

<style scoped>
.menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 10px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  transition: all 0.3s;
}

.menu-toggle:hover {
  border-color: #409eff;
  color: #409eff;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.toggle-icon {
  font-size: 18px;
  transition: transform 0.3s;
}
</style>

