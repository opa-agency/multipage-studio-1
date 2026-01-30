<template>
  <div class="fade-in">
    <slot />
  </div>
</template>

<script setup>
import { provide, inject } from 'vue'

const FadeInStaggerKey = Symbol('FadeInStagger')

const isInStaggerGroup = inject(FadeInStaggerKey, false)
</script>

<style scoped>
.fade-in {
  animation: fadeIn 0.5s ease-in-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

