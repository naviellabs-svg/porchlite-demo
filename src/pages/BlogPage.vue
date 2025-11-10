<template>
  <section class="mx-auto max-w-6xl px-6 py-12">
    <h1 class="text-3xl font-extrabold mb-4">Porchlight Insights</h1>
    <p class="text-gray-600 mb-8">
      Placeholder blog index. Each microsite would surface niche-specific articles here.
    </p>
    <div class="grid md:grid-cols-3 gap-6">
      <article class="card bg-base-200 shadow-sm" v-for="i in 3" :key="i">
        <div class="card-body">
          <h3 class="card-title">Sample Article {{ i }}</h3>
          <p class="text-gray-600">
            Preview text for this placeholder article. Replace with CMS-driven content later.
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
