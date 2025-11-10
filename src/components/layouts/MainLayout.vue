<template>
  <div class="min-h-screen flex flex-col bg-base-100">
    <TopNavbar />

    <main class="flex-1">
      <!-- everything inside the app renders here -->
      <slot />
    </main>

    <footer class="footer p-6 bg-base-200 text-base-content">
      <div>© 2025 Porchlight Insurance Partners. All rights reserved.</div>
      <div class="ml-auto flex gap-4">
        <RouterLink to="/privacy">Privacy</RouterLink>
        <RouterLink to="/terms">Terms</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import TopNavbar from '@/components/layouts/TopNavbar.vue'
</script>
