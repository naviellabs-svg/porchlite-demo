<script setup lang="ts">
type Post = { title: string; excerpt: string; link?: string }

defineProps<{
  title?: string
  posts: Post[]
}>()
</script>

<template>
  <section class="bg-base-100">
    <div class="mx-auto max-w-6xl px-6 py-12">
      <div class="flex items-end justify-between mb-8">
        <h2 class="text-2xl md:text-3xl font-bold">
          {{ title || 'Insights & Articles' }}
        </h2>
        <RouterLink :to="{ name: 'blog' }" class="link link-primary">View all →</RouterLink>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="(p, i) in posts"
          :key="i"
          class="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div class="card-body">
            <h3 class="card-title text-lg">{{ p.title }}</h3>
            <p class="text-gray-600">{{ p.excerpt }}</p>
            <div class="card-actions mt-3">
              <a :href="p.link || '#'" target="_blank" class="link link-primary">Read more →</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
