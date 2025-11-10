<template>
  <div class="navbar bg-base-100 px-6 border-b">
    <!-- Left -->
    <div class="navbar-start">
      <RouterLink to="/" class="font-extrabold text-xl text-primary tracking-wide">
        Porchlight
      </RouterLink>
    </div>

    <!-- Center -->
    <div class="navbar-center hidden md:flex">
      <ul class="menu menu-horizontal gap-3">
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/memory-care">Memory Care</RouterLink></li>
        <li><RouterLink to="/skilled-nursing">Skilled Nursing</RouterLink></li>
      </ul>
    </div>

    <!-- Right -->
    <div class="navbar-end">
      <RouterLink to="/contact" class="btn btn-primary btn-sm">Get a consultation</RouterLink>
    </div>
  </div>
</template>
