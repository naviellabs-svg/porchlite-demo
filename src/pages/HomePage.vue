<template>
  <section class="mx-auto max-w-6xl px-6 py-16">
    <h1 class="text-4xl font-extrabold">Porchlight Insurance Partners</h1>
    <p class="mt-3 text-gray-600 max-w-2xl">
      A clean hub for our healthcare insurance niches. Pick a segment to explore.
    </p>
    <div class="grid md:grid-cols-2 gap-6 mt-8">
      <RouterLink to="/memory-care" class="card bg-base-200 hover:shadow-md hover:bg-primary/50">
        <div class="card-body">
          <h3 class="card-title">Memory Care</h3>
          <p>Dementia & Alzheimer’s care programs.</p>
        </div>
      </RouterLink>
      <RouterLink to="/skilled-nursing" class="card bg-base-200 hover:shadow-md hover:bg-primary/50">
        <div class="card-body">
          <h3 class="card-title">Skilled Nursing</h3>
          <p>Integrated risk, benefits, and P&C for SNFs.</p>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
