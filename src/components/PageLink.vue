<template>
  <article :key="page.href">
    <Border
      position="left"
      class="relative flex flex-col items-start pl-8"
    >
      <h3 class="mt-6 text-base font-semibold text-neutral-950">
        {{ page.title }}
      </h3>
      <time
        :dateTime="page.date"
        class="order-first text-sm text-neutral-600"
      >
        {{ formatDate(page.date) }}
      </time>
      <p class="mt-2.5 text-base text-neutral-600">{{ page.description }}</p>
      <RouterLink
        :to="page.href"
        class="mt-6 flex gap-x-3 text-base font-semibold text-neutral-950 transition hover:text-neutral-700"
        :aria-label="`Read more: ${page.title}`"
      >
        Read more
        <svg viewBox="0 0 24 6" aria-hidden="true" class="w-6 flex-none fill-current">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M24 3 18 .5v2H0v1h18v2L24 3Z"
          />
        </svg>
        <span class="absolute inset-0" />
      </RouterLink>
    </Border>
  </article>
</template>

<script setup>
import Border from './Border.vue'
import { formatDate } from '../lib/formatDate'

defineProps({
  page: {
    type: Object,
    required: true,
  },
})
</script>
