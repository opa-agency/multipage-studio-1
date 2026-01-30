<template>
  <RootLayout>
    <RouterView />
  </RootLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import RootLayout from '@/components/RootLayout.vue'
</script>
