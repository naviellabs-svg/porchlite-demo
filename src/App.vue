<template>
  <!-- App shell always mounted -->
  <MainLayout>
    <!-- For now we render the current route inside MainLayout.
         We'll add routes next, but this lets us see the frame. -->
    <RouterView />
  </MainLayout>

  <!-- Teleport targets for later (modals/popovers) -->
  <div id="modals"></div>
  <div id="popovers"></div>
</template>

<script setup lang="ts">
import MainLayout from './components/layouts/MainLayout.vue'
</script>
