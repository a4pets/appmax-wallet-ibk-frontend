<template>
  <input
    :value="formattedValue"
    @input="handleInput"
    @blur="handleBlur"
    type="text"
    inputmode="decimal"
    v-bind="$attrs"
  />
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: [Number, String],
    default: 0
  }
})

const emit = defineEmits(['update:modelValue'])

const internalValue = ref(props.modelValue || 0)

watch(() => props.modelValue, (newValue) => {
  internalValue.value = newValue || 0
})

const formattedValue = computed(() => {
  const num = parseFloat(internalValue.value) || 0
  return num.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
})

const handleInput = (event) => {
  let value = event.target.value

  value = value.replace(/\D/g, '')

  const numericValue = parseFloat(value) / 100

  internalValue.value = numericValue
  emit('update:modelValue', numericValue)
}

const handleBlur = () => {
  if (internalValue.value === 0 || internalValue.value === '') {
    internalValue.value = 0
    emit('update:modelValue', 0)
  }
}
</script>
