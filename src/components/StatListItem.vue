<template>
  <Border
    as="div"
    position="left"
    class="flex flex-col-reverse pl-8"
  >
    <dt class="mt-2 text-base text-neutral-600">{{ label }}</dt>
    <dd class="font-display text-3xl font-semibold text-neutral-950 sm:text-4xl">
      {{ value }}
    </dd>
  </Border>
</template>

<script setup>
import Border from './Border.vue'

defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
})
</script>
