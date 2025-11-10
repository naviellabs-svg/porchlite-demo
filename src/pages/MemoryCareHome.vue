<script setup lang="ts">
import MicrositeLayout from '@/components/layouts/MicrositeLayout.vue'
import { memoryCareSite } from '@/sites/memoryCare'
import HeroSimple from '@/components/sections/HeroSimple.vue'
import ServicesGrid from '@/components/sections/ServicesGrid.vue'
import FAQAccordion from '@/components/sections/FAQAccordion.vue'
import BlogPreview from '@/components/sections/BlogPreview.vue'

const services = [
  {
    title: 'Risk Management',
    text: 'Incident prevention, compliance, and claims handling built for healthcare operations.',
  },
  {
    title: 'Employee Benefits',
    text: 'Plan design and renewals that help recruit and retain skilled staff.',
  },
  {
    title: 'Property & Casualty',
    text: 'Property, liability, and cyber coverage protecting every facility asset.',
  },
]

const faqs = [
  {
    q: 'Do you specialize in memory care?',
    a: 'Yes — dementia and Alzheimer’s environments are a core focus.',
  },
  {
    q: 'Can you work with our current carriers?',
    a: 'Absolutely. We’ll align program design with incumbent partners.',
  },
  { q: 'Typical onboarding timeline?', a: 'Discovery and alignment typically run 2–4 weeks.' },
]
const posts = [
  {
    title: 'Reducing Incidents in Memory Care',
    excerpt: 'How proactive risk programs can improve resident safety.',
  },
  {
    title: 'Benefits That Support Care Staff',
    excerpt: 'Designing plans that lower burnout and turnover.',
  },
  {
    title: 'Cyber Liability in Healthcare',
    excerpt: 'Simple steps to safeguard patient data and records.',
  },
]
</script>

<template>
  <MicrositeLayout :site="memoryCareSite">
    <HeroSimple
      eyebrow="Memory Care"
      title="Calm,"
      highlight="competent"
      desc="Insurance & risk programs tailored to dementia and Alzheimer’s care environments."
      :primary-to="{ name: 'contact' }"
      primary-label="Talk to an advisor"
      :secondary-to="{ name: 'services' }"
      secondary-label="Explore services"
    />

    <ServicesGrid :services="services" />
    <FAQAccordion :items="faqs" />
    <BlogPreview :posts="posts" />
  </MicrositeLayout>
</template>
