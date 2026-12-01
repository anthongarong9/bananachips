<script setup lang="ts">
import logo from '~/assets/images/logo.webp'
import chips from '~/assets/images/chips-photo.jpg'
import { site } from '~/data/site'
const a = site.about
</script>

<template>
  <section id="about" class="bg-cream-deep py-16 md:py-24">
    <div class="container-x grid items-center gap-12 lg:grid-cols-2">
      <div v-reveal class="relative mx-auto w-full max-w-md lg:max-w-none">
        <img :src="chips" alt="Close-up of crispy banana chips" class="aspect-square w-full rounded-3xl border-4 border-cocoa object-cover" loading="lazy" />
        <img :src="logo" alt="" class="absolute -bottom-6 -right-3 w-28 rotate-6 rounded-full drop-shadow-xl sm:w-36" loading="lazy" />
      </div>
      <div v-reveal="100">
        <h2 class="text-4xl sm:text-5xl">About {{ site.name }}</h2>
        <p class="mt-5 text-lg leading-relaxed">{{ a.philosophy }}</p>

        <div v-if="a.story" class="mt-4 leading-relaxed">
          <h3 class="text-2xl">Our story</h3>
          <p class="mt-1">{{ a.story }}</p>
        </div>
        <div v-else class="mt-6 rounded-2xl border-2 border-dashed border-cocoa/40 p-4 text-sm text-cocoa-soft">
          <span class="sample-tag">Placeholder</span>
          <p class="mt-2">Your brand story goes here. Write it in <code class="font-semibold">data/site.ts</code> under <code class="font-semibold">about.story</code>.</p>
        </div>

        <dl v-if="a.mission || a.vision" class="mt-6 grid gap-4 sm:grid-cols-2">
          <div v-if="a.mission"><dt class="font-display text-xl">Mission</dt><dd class="text-sm">{{ a.mission }}</dd></div>
          <div v-if="a.vision"><dt class="font-display text-xl">Vision</dt><dd class="text-sm">{{ a.vision }}</dd></div>
        </dl>
      </div>
    </div>
  </section>
</template>
