<template>
  <div class="fade-in-stagger">
    <slot />
  </div>
</template>

<script setup>
import { provide } from 'vue'

const FadeInStaggerKey = Symbol('FadeInStagger')

defineProps({
  faster: {
    type: Boolean,
    default: false,
  },
})

provide(FadeInStaggerKey, true)
</script>

<style scoped>
.fade-in-stagger {
  --stagger-delay: 0.2s;
}

.fade-in-stagger.faster {
  --stagger-delay: 0.12s;
}
</style>

