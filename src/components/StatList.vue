<template>
  <FadeInStagger v-bind="$attrs">
    <dl class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
      <slot />
    </dl>
  </FadeInStagger>
</template>

<script setup>
import FadeInStagger from './FadeInStagger.vue'
</script>
