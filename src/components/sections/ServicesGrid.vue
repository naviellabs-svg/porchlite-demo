<script setup lang="ts">
type Service = { title: string; text: string }

defineProps<{
  title?: string
  services: Service[]
}>()
</script>

<template>
  <section class="bg-base-200">
    <div class="mx-auto max-w-6xl px-6 py-12">
      <h2 class="text-2xl md:text-3xl font-bold mb-8">
        {{ title || 'Our Core Services' }}
      </h2>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="(s, i) in services"
          :key="i"
          class="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div class="card-body">
            <h3 class="card-title text-lg">{{ s.title }}</h3>
            <p class="text-gray-600">{{ s.text }}</p>
            <div class="card-actions mt-3">
              <RouterLink :to="{ name: 'services' }" class="link link-primary">
                Learn more →
              </RouterLink>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
