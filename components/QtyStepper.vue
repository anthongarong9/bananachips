<script setup lang="ts">
import { Minus, Plus } from 'lucide-vue-next'
const props = defineProps<{ modelValue: number; label?: string }>()
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const set = (n: number) => emit('update:modelValue', Math.min(99, Math.max(1, n)))
</script>

<template>
  <div class="inline-flex items-center rounded-full border-2 border-cocoa bg-white" role="group" :aria-label="label || 'Quantity'">
    <button type="button" class="grid h-9 w-9 place-items-center rounded-full hover:bg-banana/40 disabled:opacity-40" :disabled="props.modelValue <= 1" aria-label="Decrease quantity" @click="set(props.modelValue - 1)">
      <Minus :size="16" />
    </button>
    <span class="w-8 text-center font-bold tabular-nums" aria-live="polite">{{ props.modelValue }}</span>
    <button type="button" class="grid h-9 w-9 place-items-center rounded-full hover:bg-banana/40 disabled:opacity-40" :disabled="props.modelValue >= 99" aria-label="Increase quantity" @click="set(props.modelValue + 1)">
      <Plus :size="16" />
    </button>
  </div>
</template>
