<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import logo from '~/assets/images/logo.webp'
import chips from '~/assets/images/chips-photo.jpg'
import { site } from '~/data/site'
</script>

<template>
  <section id="home" class="relative overflow-hidden">
    <div class="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-banana/30" aria-hidden="true" />
    <div class="container-x relative grid items-center gap-12 py-10 md:grid-cols-[1.05fr_1fr] md:py-16 lg:py-20">
      <div>
        <p class="rise inline-block rounded-full bg-banana px-4 py-1.5 text-sm font-bold" style="--d: 0ms">{{ site.tagline }}</p>
        <h1 class="mt-5 text-[3.6rem] leading-[0.92] sm:text-7xl lg:text-[5.5rem]">
          <span class="rise block" style="--d: 120ms">Crunch into</span>
          <span class="rise block" style="--d: 240ms">happiness.</span>
        </h1>
        <p class="rise mt-6 max-w-md text-lg leading-relaxed text-cocoa-soft" style="--d: 380ms">
          Banana chips that are crunchy, light and delicious. Grab a bag for study sessions, school breaks, movie nights, or any time at all.
        </p>
        <div class="rise mt-8 flex flex-col gap-3 sm:flex-row" style="--d: 500ms">
          <NuxtLink to="/#products" class="btn btn-primary text-lg">Order Now</NuxtLink>
          <NuxtLink to="/products" class="btn btn-ghost text-lg">Discover Our Products</NuxtLink>
        </div>
      </div>

      <div class="rise relative mx-auto w-full max-w-sm pb-8 md:max-w-none" style="--d: 200ms">
        <div class="aspect-[4/5] overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] border-4 border-cocoa bg-cocoa shadow-[10px_10px_0_0_#F4B823]">
          <img :src="chips" alt="A pile of golden, crispy banana chips on a dark wooden table" class="h-full w-full object-cover" fetchpriority="high" />
        </div>
        <img :src="logo" alt="Banana Chips round logo" width="160" height="160" class="absolute -bottom-2 -left-3 w-28 -rotate-6 rounded-full drop-shadow-xl sm:w-36 lg:-left-8 lg:w-40" />
      </div>
    </div>
    <a href="#showcase" class="mx-auto mb-4 hidden w-fit items-center gap-1 text-sm font-semibold text-cocoa-soft hover:text-cocoa md:flex">
      See the flavors <ChevronDown :size="16" />
    </a>
  </section>
</template>
