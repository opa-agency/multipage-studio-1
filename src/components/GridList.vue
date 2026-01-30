<template>
  <FadeInStagger>
    <ul
      role="list"
      :class="[
        'grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3',
        className,
      ]"
    >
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
