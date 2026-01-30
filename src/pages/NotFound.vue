<template>
  <Container class="mt-24 sm:mt-32 md:mt-56">
    <div class="text-center">
      <h1 class="text-4xl font-bold">Page not found</h1>
      <p class="mt-4">Sorry, we couldn't find the page you're looking for.</p>
      <RouterLink to="/" class="mt-8 inline-block rounded-full bg-neutral-950 px-4 py-2 text-white hover:bg-neutral-800">
        Back to home
      </RouterLink>
    </div>
  </Container>
</template>

<script setup>
import Container from '@/components/Container.vue'
</script>
