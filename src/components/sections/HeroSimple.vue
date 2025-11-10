<script setup lang="ts">
type HeroProps = {
  eyebrow?: string
  title: string
  highlight?: string
  desc?: string
  primaryTo?: string | object
  primaryLabel?: string
  secondaryTo?: string | object
  secondaryLabel?: string
}
withDefaults(defineProps<HeroProps>(), {
  eyebrow: 'Healthcare Insurance',
  highlight: 'competent',
  desc: '',
  primaryTo: '/contact',
  primaryLabel: 'Talk to an advisor',
  secondaryTo: '/services',
  secondaryLabel: 'Explore services',
})
</script>

<template>
  <section class="bg-base-100">
    <div class="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <p class="uppercase tracking-wide text-secondary font-semibold mb-2">{{ eyebrow }}</p>
        <h1 class="text-4xl md:text-5xl font-extrabold leading-tight text-neutral">
          {{ title }} <span v-if="highlight" class="text-primary">{{ highlight }}</span>
        </h1>
        <p v-if="desc" class="mt-4 text-lg text-gray-600">{{ desc }}</p>
        <div class="mt-6 flex gap-3">
          <RouterLink :to="primaryTo" class="btn btn-primary">{{ primaryLabel }}</RouterLink>
          <RouterLink :to="secondaryTo" class="btn btn-outline">{{ secondaryLabel }}</RouterLink>
        </div>
      </div>

      <div class="rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/10 p-1">
        <div class="rounded-2xl bg-white p-10 shadow-lg">
          <div class="aspect-video rounded-xl bg-base-200 flex items-center justify-center">
            <span class="opacity-60">Hero visual placeholder</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
