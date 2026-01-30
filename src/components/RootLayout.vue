<template>
  <div class="root-layout">
    <header class="fixed top-0 left-0 right-0 z-50 bg-white">
      <div
        class="relative pt-4"
        :aria-hidden="expanded ? 'true' : undefined"
      >
        <Header
          :panel-id="panelId"
          :icon="MenuIcon"
          :toggle-ref="openRef"
          :expanded="expanded"
          @toggle="toggleExpanded"
        />
      </div>

      <div
        :id="panelId"
        :style="{ maxHeight: expanded ? '100vh' : '0' }"
        class="absolute top-full left-0 right-0 z-50 overflow-hidden bg-neutral-950 pt-2 transition-all duration-300"
        :aria-hidden="expanded ? undefined : 'true'"
      >
        <div class="bg-neutral-800">
          <div ref="navRef" class="bg-neutral-950 pt-14 pb-16">
            <Header
              invert
              :panel-id="panelId"
              :icon="XIcon"
              :toggle-ref="closeRef"
              :expanded="expanded"
              @toggle="toggleExpandedClose"
            />
          </div>
          <Navigation />
          <div class="relative bg-neutral-950 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-neutral-800">
            <Container>
              <div class="grid grid-cols-1 gap-y-10 pt-10 pb-16 sm:grid-cols-2 sm:pt-16">
                <div>
                  <h2 class="font-display text-base font-semibold text-white">
                    Our offices
                  </h2>
                  <Offices
                    invert
                    class="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2"
                  />
                </div>
                <div class="sm:border-l sm:border-transparent sm:pl-16">
                  <h2 class="font-display text-base font-semibold text-white">
                    Follow us
                  </h2>
                  <SocialMedia class="mt-6" invert />
                </div>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </header>

    <div
      :style="{ borderTopLeftRadius: 40, borderTopRightRadius: 40 }"
      class="relative flex flex-auto overflow-hidden bg-white pt-24 mt-16"
    >
      <div class="relative isolate flex w-full flex-col pt-9">
        <GridPattern
          class="absolute inset-x-0 -top-14 -z-10 h-[1000px] w-full mask-[linear-gradient(to_bottom_left,white_40%,transparent_50%)] fill-neutral-50 stroke-neutral-950/5"
          :yOffset="-96"
          :interactive="true"
        />

        <main class="w-full flex-auto">
          <slot />
        </main>

        <Footer />
      </div>
    </div>
  </div>
</template>

<script setup>
import { h, ref, useId, watch } from 'vue'
import { useRoute } from 'vue-router'
import Container from './Container.vue'
import Button from './Button.vue'
import Footer from './Footer.vue'
import GridPattern from './GridPattern.vue'
import Header from './Header.vue'
import Logo from './Logo.vue'
import Logomark from './Logomark.vue'
import Navigation from './Navigation.vue'
import Offices from './Offices.vue'
import SocialMedia from './SocialMedia.vue'

const route = useRoute()

const panelId = useId()
const expanded = ref(false)
const openRef = ref(null)
const closeRef = ref(null)
const navRef = ref(null)
const logoHovered = ref(false)

// Define icons inline
const MenuIcon = {
  name: 'MenuIcon',
  render() {
    return h(
      'svg',
      {
        viewBox: '0 0 24 24',
        'aria-hidden': 'true',
        class: 'h-6 w-6 fill-neutral-950 group-hover:fill-neutral-700',
      },
      [
        h('path', { d: 'M2 6h20v2H2zM2 16h20v2H2z' }),
      ],
    )
  },
}

const XIcon = {
  name: 'XIcon',
  render() {
    return h(
      'svg',
      {
        viewBox: '0 0 24 24',
        'aria-hidden': 'true',
        class: 'h-6 w-6 fill-white group-hover:fill-neutral-200',
      },
      [
        h('path', {
          d: 'm5.636 4.223 14.142 14.142-1.414 1.414L4.222 5.637z',
        }),
        h('path', {
          d: 'M4.222 18.363 18.364 4.22l1.414 1.414L5.636 19.777z',
        }),
      ],
    )
  },
}

watch(() => route.path, () => {
  expanded.value = false
})

const toggleExpanded = () => {
  expanded.value = !expanded.value
  if (expanded.value) {
    setTimeout(() => {
      closeRef.value?.focus({ preventScroll: true })
    })
  }
}

const toggleExpandedClose = () => {
  expanded.value = !expanded.value
  if (!expanded.value) {
    setTimeout(() => {
      openRef.value?.focus({ preventScroll: true })
    })
  }
}
</script>

<style scoped>
.root-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>

