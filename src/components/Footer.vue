<template>
  <Container as="footer" class="mt-24 w-full sm:mt-32 lg:mt-40">
    <FadeIn>
      <div class="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
        <nav>
          <ul role="list" class="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <li v-for="(section, sectionIndex) in navigation" :key="sectionIndex">
              <div class="font-display text-sm font-semibold tracking-wider text-neutral-950">
                {{ section.title }}
              </div>
              <ul role="list" class="mt-4 text-sm text-neutral-700">
                <li v-for="(link, linkIndex) in section.links" :key="linkIndex" class="mt-4">
                  <a
                    v-if="link.href && link.href.startsWith('http')"
                    :href="link.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="transition hover:text-neutral-950"
                  >
                    {{ link.title }}
                  </a>
                  <RouterLink
                    v-else
                    :to="link.href"
                    class="transition hover:text-neutral-950"
                  >
                    {{ link.title }}
                  </RouterLink>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
        <div class="flex lg:justify-end">
          <form class="max-w-sm">
            <h2 class="font-display text-sm font-semibold tracking-wider text-neutral-950">
              Sign up for our newsletter
            </h2>
            <p class="mt-4 text-sm text-neutral-700">
              Subscribe to get the latest design news, articles, resources and
              inspiration.
            </p>
            <div class="relative mt-6">
              <input
                type="email"
                placeholder="Email address"
                autocomplete="email"
                aria-label="Email address"
                class="block w-full rounded-2xl border border-neutral-300 bg-transparent py-4 pr-20 pl-6 text-base/6 text-neutral-950 ring-4 ring-transparent transition placeholder:text-neutral-500 focus:border-neutral-950 focus:ring-neutral-950/5 focus:outline-hidden"
              />
              <div class="absolute inset-y-1 right-1 flex justify-end">
                <button
                  type="submit"
                  aria-label="Submit"
                  class="flex aspect-square h-full items-center justify-center rounded-xl bg-neutral-950 text-white transition hover:bg-neutral-800"
                >
                  <svg viewBox="0 0 16 6" aria-hidden="true" class="w-4">
                    <path
                      fill="currentColor"
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M16 3 10 .5v2H0v1h10v2L16 3Z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <div class="mt-24 mb-20 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-neutral-950/10 pt-12">
        <RouterLink to="/" aria-label="Home">
          <Logo class="h-8" fill-on-hover />
        </RouterLink>
        <p class="text-sm text-neutral-700">
          © Studio Agency Inc. {{ new Date().getFullYear() }}
        </p>
      </div>
    </FadeIn>
  </Container>
</template>

<script setup>
import Container from './Container.vue'
import FadeIn from './FadeIn.vue'
import Logo from './Logo.vue'
import { socialMediaProfiles } from './socialMediaProfiles.js'

const navigation = [
  {
    title: 'Work',
    links: [
      { title: 'FamilyFund', href: '#/work/family-fund' },
      { title: 'Unseal', href: '#/work/unseal' },
      { title: 'Phobia', href: '#/work/phobia' },
      {
        title: 'See all →',
        href: '#/work',
      },
    ],
  },
  {
    title: 'Company',
    links: [
      { title: 'About', href: '#/about' },
      { title: 'Process', href: '#/process' },
      { title: 'Blog', href: '#/blog' },
      { title: 'Contact us', href: '#/contact' },
    ],
  },
  {
    title: 'Connect',
    links: socialMediaProfiles,
  },
]
</script>


