<script setup lang="ts">
useHead({ title: 'Our Products | Banana Chips' })
</script>

<template>
  <section class="py-12 md:py-20">
    <div class="container-x">
      <h1 class="text-5xl sm:text-6xl">Our products</h1>
      <p class="mb-10 mt-3 max-w-lg text-lg text-cocoa-soft">Choose a flavor and a size, set how many you want, and add it to your cart.</p>
      <ProductGrid />
    </div>
  </section>
</template>
