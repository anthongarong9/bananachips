<script setup lang="ts">
import { Menu, X, ShoppingBag } from 'lucide-vue-next'
import logo from '~/assets/images/logo.webp'
import { site } from '~/data/site'

const { count, openCart } = useCart()
const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { menuOpen.value = false })

const links = [
  { label: 'Home', to: '/' },
  { label: 'Our Products', to: '/#products' },
  { label: 'How It’s Made', to: '/#how-its-made' },
  { label: 'Contact', to: '/#contact' }
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b-2 border-cocoa/10 bg-cream/95 backdrop-blur">
    <nav class="container-x flex h-16 items-center justify-between gap-4" aria-label="Main">
      <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="Banana Chips home">
        <img :src="logo" alt="" width="44" height="44" class="h-11 w-11 rounded-full" />
        <span class="font-display text-2xl leading-none">{{ site.name }}</span>
      </NuxtLink>

      <ul class="hidden items-center gap-8 font-semibold md:flex">
        <li v-for="l in links" :key="l.to">
          <NuxtLink :to="l.to" class="py-2 hover:text-crisp">{{ l.label }}</NuxtLink>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <NuxtLink to="/#products" class="btn btn-primary hidden px-5 py-2 text-sm sm:inline-flex">Order Now</NuxtLink>
        <button type="button" class="relative grid h-11 w-11 place-items-center rounded-full hover:bg-banana/40" :aria-label="`Open cart, ${count} items`" @click="openCart">
          <ShoppingBag :size="24" />
          <span v-if="count" class="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-cocoa px-1 text-xs font-bold text-cream">{{ count }}</span>
        </button>
        <button type="button" class="grid h-11 w-11 place-items-center rounded-full hover:bg-banana/40 md:hidden" :aria-expanded="menuOpen" aria-controls="mobile-menu" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen">
          <X v-if="menuOpen" :size="24" />
          <Menu v-else :size="24" />
        </button>
      </div>
    </nav>

    <div v-if="menuOpen" id="mobile-menu" class="border-t-2 border-cocoa/10 bg-cream md:hidden">
      <ul class="container-x flex flex-col py-3 font-semibold">
        <li v-for="l in links" :key="l.to">
          <NuxtLink :to="l.to" class="block py-3 text-lg" @click="menuOpen = false">{{ l.label }}</NuxtLink>
        </li>
        <li class="pt-2 pb-3"><NuxtLink to="/#products" class="btn btn-primary w-full" @click="menuOpen = false">Order Now</NuxtLink></li>
      </ul>
    </div>
  </header>
</template>
