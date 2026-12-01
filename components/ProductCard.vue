<script setup lang="ts">
import { ShoppingBag, Info, X, Check } from 'lucide-vue-next'
import type { Product } from '~/data/products'

const props = defineProps<{ product: Product }>()
const { add, openCart } = useCart()

const variantId = ref(props.product.variants[0].id)
const qty = ref(1)
const showDetails = ref(false)
const justAdded = ref(false)
const variant = computed(() => props.product.variants.find((v) => v.id === variantId.value)!)

function addToCart() {
  add(props.product.id, variantId.value, qty.value)
  justAdded.value = true
  qty.value = 1
  setTimeout(() => (justAdded.value = false), 1400)
}
function buyNow() { addToCart(); showDetails.value = false; openCart() }

onMounted(() => {
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') showDetails.value = false }
</script>

<template>
  <article class="group flex flex-col overflow-hidden rounded-3xl border-2 border-cocoa bg-white">
    <div class="relative aspect-[5/4] overflow-hidden bg-cream-deep">
      <img :src="product.image" :alt="product.name" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
      <span v-if="product.sample" class="sample-tag absolute left-3 top-3 bg-cream">Sample details</span>
    </div>

    <div class="flex flex-1 flex-col p-5">
      <h3 class="text-2xl leading-tight">{{ product.name }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-cocoa-soft">{{ product.description }}</p>

      <fieldset class="mt-4">
        <legend class="mb-2 text-sm font-bold">Size</legend>
        <div class="flex flex-wrap gap-2">
          <label v-for="v in product.variants" :key="v.id" class="cursor-pointer">
            <input v-model="variantId" type="radio" :name="`size-${product.id}`" :value="v.id" class="peer sr-only" />
            <span class="block rounded-full border-2 border-cocoa/30 px-3 py-1.5 text-sm font-semibold peer-checked:border-cocoa peer-checked:bg-banana peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">{{ v.label }}</span>
          </label>
        </div>
        <p class="mt-1.5 text-xs text-cocoa-soft">{{ variant.weight }}</p>
      </fieldset>

      <div class="mt-4 flex items-end justify-between gap-3">
        <div>
          <p class="font-display text-3xl leading-none">{{ formatPrice(variant.price) }}</p>
          <p v-if="product.sample" class="mt-1 text-xs text-cocoa-soft">Sample price</p>
        </div>
        <QtyStepper v-model="qty" />
      </div>

      <div class="mt-5 grid grid-cols-[1fr_auto] gap-2">
        <button type="button" class="btn btn-primary" @click="addToCart">
          <Check v-if="justAdded" :size="18" /><ShoppingBag v-else :size="18" />
          {{ justAdded ? 'Added' : 'Add to Cart' }}
        </button>
        <button type="button" class="btn btn-ghost px-4" :aria-label="`View details for ${product.name}`" @click="showDetails = true">
          <Info :size="18" /><span class="hidden sm:inline">Details</span>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="showDetails" class="fixed inset-0 z-50 flex items-end justify-center bg-cocoa-deep/70 p-0 sm:items-center sm:p-6" @click.self="showDetails = false">
        <div class="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border-2 border-cocoa bg-cream sm:rounded-3xl" role="dialog" aria-modal="true" :aria-label="product.name">
          <div class="relative">
            <img :src="product.image" :alt="product.name" class="aspect-[5/4] w-full object-cover sm:aspect-[16/9]" />
            <button type="button" class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream" aria-label="Close details" @click="showDetails = false"><X :size="20" /></button>
          </div>
          <div class="p-6">
            <h3 class="text-3xl">{{ product.name }}</h3>
            <p class="mt-2 text-cocoa-soft">{{ product.description }}</p>
            <p class="mt-3 text-sm">{{ product.details }}</p>
            <ul class="mt-4 divide-y divide-cocoa/15 rounded-2xl border-2 border-cocoa/20 bg-white">
              <li v-for="v in product.variants" :key="v.id" class="flex items-center justify-between px-4 py-3 text-sm">
                <span><strong>{{ v.label }}</strong> <span class="text-cocoa-soft">· {{ v.weight }}</span></span>
                <strong>{{ formatPrice(v.price) }}</strong>
              </li>
            </ul>
            <p v-if="product.sample" class="mt-3 text-xs text-cocoa-soft">Name, sizes and prices are sample details until confirmed.</p>
            <button type="button" class="btn btn-primary mt-6 w-full" @click="buyNow"><ShoppingBag :size="18" /> Add selected size and view cart</button>
          </div>
        </div>
      </div>
    </Teleport>
  </article>
</template>
