<template>
  <component :is="image ? BlockquoteWithImage : BlockquoteWithoutImage" v-bind="$props">
    <slot />
  </component>
</template>

<script setup>
import { h } from 'vue'
import Border from './Border.vue'

defineProps({
  author: {
    type: Object,
    required: true,
  },
  image: Object,
  className: String,
})

const BlockquoteWithImage = {
  template: `
    <figure :class="[
      'grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-8 sm:grid-cols-12 sm:grid-rows-[1fr_auto_auto_1fr] sm:gap-x-10 lg:gap-x-16',
      className,
    ]">
      <blockquote class="col-span-2 text-xl/7 text-neutral-600 sm:col-span-7 sm:col-start-6 sm:row-start-2">
        <slot />
      </blockquote>
      <div class="col-start-1 row-start-2 overflow-hidden rounded-xl bg-neutral-100 sm:col-span-5 sm:row-span-full sm:rounded-3xl">
        <img
          alt=""
          :src="image.src"
          :srcSet="image.srcSet"
          class="h-12 w-12 object-cover grayscale sm:aspect-7/9 sm:h-auto sm:w-full"
        />
      </div>
      <figcaption class="text-sm text-neutral-950 sm:col-span-7 sm:row-start-3 sm:text-base">
        <span class="font-semibold">{{ author.name }}</span>
        <span class="hidden font-semibold sm:inline">, </span>
        <br class="sm:hidden" />
        <span class="sm:font-semibold">{{ author.role }}</span>
      </figcaption>
    </figure>
  `,
  props: ['author', 'image', 'className'],
}

const BlockquoteWithoutImage = {
  template: `
    <Border position="left" :class="['pl-8', className]">
      <figure class="text-sm">
        <blockquote class="text-neutral-600">
          <slot />
        </blockquote>
        <figcaption class="mt-6 font-semibold text-neutral-950">
          {{ author.name }}, {{ author.role }}
        </figcaption>
      </figure>
    </Border>
  `,
  props: ['author', 'className'],
  components: { Border },
}
</script>
