<template>
  <ul role="list" :class="[className, 'flex flex-wrap gap-4']">
    <slot />
  </ul>
</template>

<script setup>
defineProps({
  className: String,
})
</script>
