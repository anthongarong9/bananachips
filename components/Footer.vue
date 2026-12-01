<script setup lang="ts">
import { Facebook, Instagram } from 'lucide-vue-next'
import logo from '~/assets/images/logo.webp'
import { site } from '~/data/site'
import { products } from '~/data/products'
const c = site.contact
const year = new Date().getFullYear()
</script>

<template>
  <footer class="on-dark bg-cocoa text-cream">
    <div class="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div class="sm:col-span-2 lg:col-span-1">
        <div class="flex items-center gap-3">
          <img :src="logo" alt="" width="56" height="56" class="h-14 w-14 rounded-full" loading="lazy" />
          <span class="font-display text-2xl">{{ site.name }}</span>
        </div>
        <p class="mt-3 max-w-xs text-sm text-cream/80">{{ site.tagline }}. {{ site.descriptor.replaceAll('·', ',') }}.</p>
      </div>
      <nav aria-label="Footer">
        <h2 class="font-display text-xl">Explore</h2>
        <ul class="mt-3 space-y-2 text-sm">
          <li><NuxtLink to="/" class="hover:underline">Home</NuxtLink></li>
          <li><NuxtLink to="/#how-its-made" class="hover:underline">How It’s Made</NuxtLink></li>
          <li><NuxtLink to="/#contact" class="hover:underline">Contact</NuxtLink></li>
          <li><NuxtLink to="/checkout" class="hover:underline">Checkout</NuxtLink></li>
        </ul>
      </nav>
      <nav aria-label="Products">
        <h2 class="font-display text-xl">Products</h2>
        <ul class="mt-3 space-y-2 text-sm">
          <li v-for="p in products" :key="p.id"><NuxtLink to="/products" class="hover:underline">{{ p.name }}</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <h2 class="font-display text-xl">Reach us</h2>
        <ul class="mt-3 space-y-2 text-sm">
          <li v-if="c.email"><a :href="`mailto:${c.email}`" class="hover:underline">{{ c.email }}</a></li>
          <li v-if="c.phone"><a :href="`tel:${c.phone}`" class="hover:underline">{{ c.phone }}</a></li>
          <li v-if="c.address">{{ c.address }}</li>
          <li v-if="!c.email && !c.phone && !c.address" class="text-cream/60">Contact details not set yet</li>
        </ul>
        <div class="mt-4 flex gap-3">
          <a v-if="c.facebook" :href="c.facebook" target="_blank" rel="noopener" class="grid h-10 w-10 place-items-center rounded-full border-2 border-cream/60 hover:bg-cream hover:text-cocoa" aria-label="Facebook"><Facebook :size="18" /></a>
          <a v-if="c.instagram" :href="c.instagram" target="_blank" rel="noopener" class="grid h-10 w-10 place-items-center rounded-full border-2 border-cream/60 hover:bg-cream hover:text-cocoa" aria-label="Instagram"><Instagram :size="18" /></a>
        </div>
      </div>
    </div>
    <div class="border-t border-cream/15 py-4 text-center text-xs text-cream/70">&copy; {{ year }} {{ site.name }}. All rights reserved.</div>
  </footer>
</template>
