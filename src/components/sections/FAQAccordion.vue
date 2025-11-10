<script setup lang="ts">
type QA = { q: string; a: string }

defineProps<{
  title?: string
  items: QA[]
}>()
</script>

<template>
  <section class="bg-base-100">
    <div class="mx-auto max-w-6xl px-6 py-12">
      <h2 class="text-2xl md:text-3xl font-bold mb-6">
        {{ title || 'Frequently Asked Questions' }}
      </h2>

      <div class="join join-vertical w-full">
        <div
          v-for="(item, i) in items"
          :key="i"
          class="collapse collapse-arrow join-item border border-base-300"
        >
          <!-- each has its own checkbox so it can open independently -->
          <input type="checkbox" aria-label="Toggle answer" />
          <div class="collapse-title text-lg font-medium">
            {{ item.q }}
          </div>
          <div class="collapse-content text-gray-600">
            <p>{{ item.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
