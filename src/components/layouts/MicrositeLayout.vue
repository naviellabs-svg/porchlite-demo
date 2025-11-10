<!-- src/layouts/MicrositeLayout.vue -->
<script setup lang="ts">
type SiteConfig = {
  name: string
  tagline: string
  accent?: string
  heroImage?: string
}
defineProps<{ site: SiteConfig }>()
</script>

<template>
  <!-- Pure shell: just spacing + content container -->
  <section class="bg-base-100">
    <div class="mx-auto max-w-6xl px-6 py-6">
      <!-- optional small breadcrumb/label could go here later -->
      <slot />
    </div>
  </section>
</template>
