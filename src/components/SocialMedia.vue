<template>
  <ul
    role="list"
    :class="[
      'flex gap-x-10',
      invert ? 'text-white' : 'text-neutral-950',
      className,
    ]"
  >
    <li v-for="profile in socialMediaProfiles" :key="profile.title">
      <a
        :href="profile.href"
        :aria-label="profile.title"
        target="_blank"
        rel="noopener noreferrer"
        :class="[
          'transition',
          invert ? 'hover:text-neutral-200' : 'hover:text-neutral-700',
        ]"
      >
        <component :is="profile.icon" class="h-6 w-6 fill-current" />
      </a>
    </li>
  </ul>
</template>

<script setup>
import FacebookIcon from './icons/FacebookIcon.vue'
import InstagramIcon from './icons/InstagramIcon.vue'
import GitHubIcon from './icons/GitHubIcon.vue'
import DribbbleIcon from './icons/DribbbleIcon.vue'

defineProps({
  className: {
    type: String,
    default: '',
  },
  invert: {
    type: Boolean,
    default: false,
  },
})

const socialMediaProfiles = [
  { title: 'Facebook', href: 'https://facebook.com', icon: FacebookIcon },
  { title: 'Instagram', href: 'https://instagram.com', icon: InstagramIcon },
  { title: 'GitHub', href: 'https://github.com', icon: GitHubIcon },
  { title: 'Dribbble', href: 'https://dribbble.com', icon: DribbbleIcon },
]
</script>

