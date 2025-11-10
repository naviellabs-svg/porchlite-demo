import { createRouter, createWebHistory } from 'vue-router'
import HomeLanding from '@/pages/HomePage.vue'
import MemoryCareHome from '@/pages/MemoryCareHome.vue'
import SkilledNursingHome from '@/pages/SkilledNursingHome.vue'
import Services from '@/pages/ServicesPage.vue'
import Contact from '@/pages/ContactPage.vue'
import BlogPage from '@/pages/BlogPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeLanding, meta: { title: 'Home' } },
    {
      path: '/memory-care',
      name: 'memory-care',
      component: MemoryCareHome,
      meta: { title: 'Memory Care' },
    },
    {
      path: '/skilled-nursing',
      name: 'skilled-nursing',
      component: SkilledNursingHome,
      meta: { title: 'Skilled Nursing' },
    },
    { path: '/services', name: 'services', component: Services, meta: { title: 'Services' } },
    { path: '/contact', name: 'contact', component: Contact, meta: { title: 'Contact' } },
    { path: '/blog', name: 'blog', component: BlogPage, meta: { title: 'Blog' } }
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  const base = 'Porchlight Insurance Partners'
  document.title = to.meta.title ? `${to.meta.title} • ${base}` : base
})

export default router
