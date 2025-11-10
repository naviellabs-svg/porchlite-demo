<script setup lang="ts">
import MicrositeLayout from '@/components/layouts/MicrositeLayout.vue'
import { skilledNursingSite } from '@/sites/skilledNursing'
import HeroSimple from '@/components/sections/HeroSimple.vue'
import ServicesGrid from '@/components/sections/ServicesGrid.vue'
import FAQAccordion from '@/components/sections/FAQAccordion.vue'
import BlogPreview from '@/components/sections/BlogPreview.vue'

const services = [
  {
    title: 'Clinical Risk Programs',
    text: 'Claims tracking, incident reporting, and staff training to reduce liability in SNFs.',
  },
  {
    title: 'Workforce Benefits',
    text: 'Comprehensive health and retention programs for 24/7 nursing teams.',
  },
  {
    title: 'Regulatory Compliance',
    text: 'Support for state & federal reporting, audits, and accreditation risk reduction.',
  },
]

const faqs = [
  {
    q: 'Will you coordinate with our DON and admin?',
    a: 'Yes — we collaborate with leadership to align risk, benefits, and operations.',
  },
  {
    q: 'Can you help us reduce total cost of risk?',
    a: 'We target loss drivers with prevention, training, and optimized coverage.',
  },
  {
    q: 'Do you support multi-facility groups?',
    a: 'Yes — we handle program design and reporting across multiple facilities.',
  },
]

const posts = [
  {
    title: 'Managing Clinical Risk in SNFs',
    excerpt: 'Incident tracking and staff training for safer operations.',
  },
  {
    title: 'Attracting Nursing Talent',
    excerpt: 'Retention strategies through competitive benefits and culture.',
  },
  {
    title: 'Compliance Made Simple',
    excerpt: 'Meeting CMS and state requirements efficiently.',
  },
]
</script>

<template>
  <MicrositeLayout :site="skilledNursingSite">
    <HeroSimple
      eyebrow="Skilled Nursing"
      title="Integrated,"
      highlight="defensible"
      desc="Benefits and P&C that protect staff, residents, and operations in SNFs."
      :primary-to="{ name: 'contact' }"
      primary-label="Talk to an advisor"
      :secondary-to="{ name: 'services' }"
      secondary-label="Explore services"
    />

    <ServicesGrid title="Skilled Nursing Focus Areas" :services="services" />

    <FAQAccordion :items="faqs" />
    <BlogPreview :posts="posts" />
  </MicrositeLayout>
</template>
