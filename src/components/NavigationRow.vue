<template>
  <div class="even:mt-px sm:bg-neutral-950">
    <Container>
      <div class="grid grid-cols-1 sm:grid-cols-2">
        <slot />
      </div>
    </Container>
  </div>
</template>

<script setup>
import Container from './Container.vue'
</script>
