<template>
  <div
    :class="[
      'relative isolate bg-neutral-50 py-16 sm:py-28 md:py-32',
      className,
    ]"
  >
    <GridPattern
      class="absolute inset-0 -z-10 h-full w-full mask-[linear-gradient(to_bottom_left,white_50%,transparent_60%)] fill-neutral-100 stroke-neutral-950/5"
      :yOffset="-256"
    />
    <Container>
      <FadeIn>
        <figure class="mx-auto max-w-4xl">
          <blockquote class="relative font-display text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl">
            <p class="before:content-[_open-quote_] after:content-[_close-quote_] sm:before:absolute sm:before:right-full">
              <slot />
            </p>
          </blockquote>
          <figcaption class="mt-10">
            <img :src="client.logo" :alt="client.name" />
          </figcaption>
        </figure>
      </FadeIn>
    </Container>
  </div>
</template>

<script setup>
import Container from './Container.vue'
import FadeIn from './FadeIn.vue'
import GridPattern from './GridPattern.vue'

defineProps({
  client: {
    type: Object,
    required: true,
    validator(obj) {
      return obj.logo && obj.name
    },
  },
  className: String,
})
</script>
