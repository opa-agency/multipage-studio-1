<template>
  <div :class="['relative pt-24 sm:pt-32 lg:pt-40', className]">
    <div class="absolute inset-x-0 top-0 -z-10 h-[884px] overflow-hidden rounded-t-4xl bg-gradient-to-b from-neutral-50">
      <GridPattern
        class="absolute inset-0 h-full w-full mask-[linear-gradient(to_bottom_left,white_40%,transparent_50%)] fill-neutral-100 stroke-neutral-950/5"
        :yOffset="-270"
      />
    </div>

    <SectionIntro :title="title" :smaller="true">
      <p v-if="intro">{{ intro }}</p>
    </SectionIntro>

    <Container :class="[intro ? 'mt-24' : 'mt-16']">
      <FadeInStagger class="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
        <FadeIn v-for="page in pages" :key="page.href">
          <PageLink :page="page" />
        </FadeIn>
      </FadeInStagger>
    </Container>
  </div>
</template>

<script setup>
import Container from './Container.vue'
import FadeIn from './FadeIn.vue'
import FadeInStagger from './FadeInStagger.vue'
import GridPattern from './GridPattern.vue'
import PageLink from './PageLink.vue'
import SectionIntro from './SectionIntro.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  pages: {
    type: Array,
    required: true,
  },
  intro: String,
  className: String,
})
</script>
