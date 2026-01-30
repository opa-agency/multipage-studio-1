<template>
  <Container v-bind="$attrs">
    <FadeIn class="max-w-2xl">
      <h2>
        <span
          v-if="eyebrow"
          :class="[
            'mb-6 block font-display text-base font-semibold',
            invert ? 'text-white' : 'text-neutral-950',
          ]"
        >
          {{ eyebrow }}
        </span>
        <span v-if="eyebrow" class="sr-only"> - </span>
        <span
          :class="[
            'block font-display tracking-tight text-balance',
            smaller
              ? 'text-2xl font-semibold'
              : 'text-4xl font-medium sm:text-5xl',
            invert ? 'text-white' : 'text-neutral-950',
          ]"
        >
          {{ title }}
        </span>
      </h2>
      <div
        v-if="$slots.default"
        :class="[
          'mt-6 text-xl',
          invert ? 'text-neutral-300' : 'text-neutral-600',
        ]"
      >
        <slot />
      </div>
    </FadeIn>
  </Container>
</template>

<script setup>
import Container from './Container.vue'
import FadeIn from './FadeIn.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  eyebrow: String,
  smaller: {
    type: Boolean,
    default: false,
  },
  invert: {
    type: Boolean,
    default: false,
  },
})
</script>
