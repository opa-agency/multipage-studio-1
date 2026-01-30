<template>
  <FadeInStagger>
    <ul role="list" :class="['text-base text-neutral-600', className]">
      <slot />
    </ul>
  </FadeInStagger>
</template>

<script setup>
import FadeInStagger from './FadeInStagger.vue'

defineProps({
  className: String,
})
</script>
