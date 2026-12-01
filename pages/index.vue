<script setup lang="ts">
useHead({ title: 'Banana Chips | Small chips, big happiness' })
</script>

<template>
  <div>
    <HeroSection />
    <ProductShowcase />
    <section id="products" class="py-16 md:py-24">
      <div class="container-x">
        <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 class="text-4xl sm:text-5xl">Our products</h2>
          <NuxtLink to="/products" class="font-bold underline underline-offset-4 hover:text-crisp">View the full catalog</NuxtLink>
        </div>
        <ProductGrid />
      </div>
    </section>
    <FeaturesSection />
    <section id="how-its-made" class="bg-cream-deep py-16 md:py-24">
      <div class="container-x">
        <div class="mx-auto max-w-3xl text-center">
          <h2 class="text-4xl sm:text-5xl">See how it’s made</h2>
          <p class="mt-3 text-lg text-cocoa-soft">Watch the homemade Banana Chips preparation process.</p>
        </div>
        <div class="mx-auto mt-8 max-w-sm overflow-hidden rounded-3xl border-2 border-cocoa bg-cocoa shadow-[8px_8px_0_#F4B823]">
          <video
            controls
            playsinline
            preload="metadata"
            class="aspect-[9/16] w-full bg-cocoa object-contain"
            aria-label="Video showing how Banana Chips are made"
          >
            <source src="/videos/banana-chips-making.mp4" type="video/mp4" />
            Your browser does not support the video player.
          </video>
        </div>
      </div>
    </section>
    <ContactSection />
  </div>
</template>
