<template>
  <nav class="mt-px font-display text-5xl font-medium tracking-tight text-white">
    <NavigationRow>
      <NavigationItem href="/work">Our Work</NavigationItem>
      <NavigationItem href="/about">About Us</NavigationItem>
    </NavigationRow>
    <NavigationRow>
      <NavigationItem href="/process">Our Process</NavigationItem>
      <NavigationItem href="/blog">Blog</NavigationItem>
    </NavigationRow>
  </nav>
</template>

<script setup>
import NavigationRow from './NavigationRow.vue'
import NavigationItem from './NavigationItem.vue'
</script>
