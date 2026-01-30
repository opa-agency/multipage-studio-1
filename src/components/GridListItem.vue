<template>
  <li
    :class="[
      'text-base',
      invert
        ? 'text-neutral-300 before:bg-white after:bg-white/10'
        : 'text-neutral-600 before:bg-neutral-950 after:bg-neutral-100',
      className,
    ]"
  >
    <FadeIn>
      <Border position="left" class="pl-8" :invert="invert">
        <strong
          :class="[
            'font-semibold',
            invert ? 'text-white' : 'text-neutral-950',
          ]"
        >
          {{ title }}.&nbsp;
        </strong>
        <slot />
      </Border>
    </FadeIn>
  </li>
</template>

<script setup>
import FadeIn from './FadeIn.vue'
import Border from './Border.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  className: String,
  invert: {
    type: Boolean,
    default: false,
  },
})
</script>
