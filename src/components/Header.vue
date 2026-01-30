<template>
  <Container>
    <div class="flex items-center justify-between">
      <RouterLink
        to="/"
        aria-label="Home"
        @mouseenter="setLogoHovered(true)"
        @mouseleave="setLogoHovered(false)"
      >
        <Logomark
          class="h-8 sm:hidden"
          :invert="invert"
          :filled="logoHovered"
        />
        <Logo
          class="hidden h-8 sm:block"
          :invert="invert"
          :filled="logoHovered"
        />
      </RouterLink>
      <div class="flex items-center gap-x-8">
        <Button href="/contact" :invert="invert">
          Contact us
        </Button>
        <button
          ref="toggleRef"
          type="button"
          @click="toggleMenu"
          :aria-expanded="expanded ? 'true' : 'false'"
          :aria-controls="panelId"
          :class="[
            'group -m-2.5 rounded-full p-2.5 transition',
            invert ? 'hover:bg-white/10' : 'hover:bg-neutral-950/10',
          ]"
          aria-label="Toggle navigation"
        >
          <component
            :is="icon"
            :class="[
              'h-6 w-6',
              invert
                ? 'fill-white group-hover:fill-neutral-200'
                : 'fill-neutral-950 group-hover:fill-neutral-700',
            ]"
          />
        </button>
      </div>
    </div>
  </Container>
</template>

<script setup>
import { ref, inject } from 'vue'
import { RouterLink } from 'vue-router'
import Container from './Container.vue'
import Button from './Button.vue'
import Logo from './Logo.vue'
import Logomark from './Logomark.vue'

defineProps({
  panelId: String,
  icon: Object,
  expanded: Boolean,
  invert: Boolean,
  toggleRef: Object,
})

const emit = defineEmits(['toggle'])

const logoHovered = ref(false)

const setLogoHovered = (value) => {
  logoHovered.value = value
}

const toggleMenu = () => {
  emit('toggle')
}
</script>
