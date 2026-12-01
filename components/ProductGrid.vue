<script setup lang="ts">
import { products } from '~/data/products'
import { site } from '~/data/site'
</script>

<template>
  <div>
    <p v-if="site.showSampleNotice" class="mb-8 max-w-xl rounded-2xl border-2 border-dashed border-cocoa/40 bg-white/60 px-4 py-3 text-sm text-cocoa-soft">
      Product names, sizes and prices on this page are sample details. Edit <code class="font-semibold">data/products.ts</code> to set the real ones.
    </p>
    <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="(p, i) in products" :key="p.id" v-reveal="i * 80" class="flex">
        <ProductCard :product="p" class="w-full" />
      </div>
    </div>
  </div>
</template>
