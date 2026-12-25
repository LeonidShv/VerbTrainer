<template>
  <el-button v-bind="$attrs" @click="$emit('click')">
    <slot />
  </el-button>
</template>

<script setup lang="ts">
import { ElButton } from 'element-plus'
import 'element-plus/es/components/button/style/css'

defineEmits(['click'])
</script>

<style lang="scss" scoped>

:deep(.el-button--primary) {
    background-color: #409eff;
    border-color: #409eff;
    font-weight: 600;
}

:deep(.el-button--primary:hover) {
    background-color: #66b1ff;
    border-color: #66b1ff;
}

:deep(.el-button--success) {
    background-color: #67c23a;
    border-color: #67c23a;
    font-weight: 600;
}

:deep(.el-button--success:hover) {
    background-color: #85ce61;
    border-color: #85ce61;
}

:deep(.el-button--large) {
    padding: 11px 23px;
    font-size: 15px;
}

:deep(.el-button:disabled) {
    background-color: #c6c6c6;
    border-color: #c6c6c6;
    color: white;
}


@media (max-width: 768px) {
  :deep(.el-button--large) {
        padding: 8px 16px;
        font-size: 13px;
    }
  }
</style>