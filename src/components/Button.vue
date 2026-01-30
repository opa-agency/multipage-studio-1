<template>
  <component
    :is="isLink ? RouterLink : 'button'"
    :to="isLink ? href : undefined"
    :type="isLink ? undefined : type"
    :class="buttonClass"
  >
    <span class="relative top-px">
      <slot />
    </span>
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  href: {
    type: String,
    default: undefined,
  },
  type: {
    type: String,
    default: 'button',
  },
  invert: {
    type: Boolean,
    default: false,
  },
  className: {
    type: String,
    default: '',
  },
})

const isLink = computed(() => Boolean(props.href))

const buttonClass = computed(() => {
  const baseClass = 'inline-flex rounded-full px-4 py-1.5 text-sm font-semibold transition'
  const colorClass = props.invert
    ? 'bg-white text-neutral-950 hover:bg-neutral-200'
    : 'bg-neutral-950 text-white hover:bg-neutral-800'

  return `${baseClass} ${colorClass} ${props.className}`
})
</script>
