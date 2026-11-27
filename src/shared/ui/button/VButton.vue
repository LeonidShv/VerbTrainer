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
