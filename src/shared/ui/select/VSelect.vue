<template>
    <el-select @update:model-value="value => $emit('update:v-model', value)" :placeholder="placeholder"
        class="w-full md:!w-40">
        <el-option v-for="({ value, label, disabled }, index) in options" :key="index" :label="label" :value="value"
            :disabled="disabled" />
    </el-select>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { ElSelect, ElOption } from 'element-plus';
import 'element-plus/es/components/select/style/css';

type SelectOption = {
    value: string | number | boolean | object;
    label?: string | number;
    disabled?: boolean;
};

defineEmits(['update:v-model']);

defineProps({
    options: {
        type: Array as PropType<SelectOption[]>,
        default: () => [],
    },
    placeholder: {
        type: String,
        default: '',
    },
});
</script>