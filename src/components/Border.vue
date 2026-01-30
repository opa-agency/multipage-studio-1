<template>
  <component
    :is="as"
    :class="[
      'relative before:absolute after:absolute',
      invert
        ? 'before:bg-white after:bg-white/10'
        : 'before:bg-neutral-950 after:bg-neutral-950/10',
      position === 'top' &&
        'before:top-0 before:left-0 before:h-px before:w-6 after:top-0 after:right-0 after:left-8 after:h-px',
      position === 'left' &&
        'before:top-0 before:left-0 before:h-6 before:w-px after:top-8 after:bottom-0 after:left-0 after:w-px',
      className,
    ]"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  as: {
    type: String,
    default: 'div',
  },
  className: String,
  position: {
    type: String,
    default: 'top',
  },
  invert: {
    type: Boolean,
    default: false,
  },
})
</script>
