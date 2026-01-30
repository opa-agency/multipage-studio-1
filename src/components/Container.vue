<template>
  <component :is="as" :class="['mx-auto max-w-7xl px-6 lg:px-8', className]">
    <div class="mx-auto max-w-2xl lg:max-w-none">
      <slot />
    </div>
  </component>
</template>

<script setup>
defineProps({
  as: {
    type: String,
    default: 'div',
  },
  className: {
    type: String,
    default: '',
  },
})
</script>
