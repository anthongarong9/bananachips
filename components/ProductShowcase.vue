<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import lineup from '~/assets/images/flavors-lineup.jpg'

const points = [
  'Crunchy, light and delicious',
  'Available in Classic, Cheese and Barbecue',
  'A snack for study time, school breaks and movie nights',
  'Easy to share, or keep all to yourself'
]
</script>

<template>
  <section id="showcase" class="on-dark bg-cocoa-deep py-16 text-cream md:py-24">
    <div class="container-x grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div v-reveal class="overflow-hidden rounded-3xl border-4 border-banana shadow-[0_0_0_6px_#4B2512]">
        <img :src="lineup" alt="Banana Chips available in Classic, Cheese and Barbecue flavors" class="aspect-[16/8] w-full object-cover sm:aspect-[940/231]" loading="lazy" />
      </div>
      <div v-reveal="120">
        <h2 class="text-4xl sm:text-5xl">Pick your crunch.</h2>
        <p class="mt-4 max-w-md text-lg leading-relaxed text-cream/85">
          Homemade Banana Chips come in three delicious flavors: Classic, Cheese and Barbecue.
        </p>
        <ul class="mt-6 space-y-3">
          <li v-for="p in points" :key="p" class="flex items-start gap-3">
            <span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-banana text-cocoa"><Check :size="14" stroke-width="3" /></span>
            <span>{{ p }}</span>
          </li>
        </ul>
        <NuxtLink to="/#products" class="btn btn-primary mt-8 text-lg">Order Now</NuxtLink>
      </div>
    </div>
  </section>
</template>
