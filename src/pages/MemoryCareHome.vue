<script setup lang="ts">
import MicrositeLayout from '@/components/layouts/MicrositeLayout.vue'
import { memoryCareSite } from '@/sites/memoryCare'
import HeroSimple from '@/components/sections/HeroSimple.vue'
import ServicesGrid from '@/components/sections/ServicesGrid.vue'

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
  </MicrositeLayout>
</template>
