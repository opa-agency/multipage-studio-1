<template>
  <li :class="[
    'rounded-full bg-neutral-100 px-4 py-1.5 text-base text-neutral-600',
    className,
  ]">
    <slot />
  </li>
</template>

<script setup>
defineProps({
  className: String,
})
</script>
