<script setup lang="ts">
import MicrositeLayout from '@/components/layouts/MicrositeLayout.vue'
import { skilledNursingSite } from '@/sites/skilledNursing'
import HeroSimple from '@/components/sections/HeroSimple.vue'
import ServicesGrid from '@/components/sections/ServicesGrid.vue'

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
    text: 'Support for state and federal reporting, audits, and accreditation risk reduction.',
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
  </MicrositeLayout>
</template>
