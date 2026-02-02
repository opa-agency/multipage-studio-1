import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import Blog from '@/pages/Blog.vue'
import BlogPost from '@/pages/BlogPost.vue'
import Contact from '@/pages/Contact.vue'
import Process from '@/pages/Process.vue'
import Work from '@/pages/Work.vue'
import CaseStudy from '@/pages/CaseStudy.vue'
import NotFound from '@/pages/NotFound.vue'

const routes = [
  {
    path: '/',
    component: Home,
  },
  {
    path: '/about',
    component: About,
  },
  {
    path: '/blog',
    component: Blog,
  },
  {
    path: '/blog/:slug',
    component: BlogPost,
  },
  {
    path: '/contact',
    component: Contact,
  },
  {
    path: '/process',
    component: Process,
  },
  {
    path: '/work',
    component: Work,
  },
  {
    path: '/work/:slug',
    component: CaseStudy,
  },
  {
    path: '/:pathMatch(.*)*',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
