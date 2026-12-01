<script setup lang="ts">
import { X, Trash2, ShoppingBag } from 'lucide-vue-next'
import { site } from '~/data/site'
const { lines, count, subtotal, total, setQty, remove, isOpen, closeCart } = useCart()
const route = useRoute()
watch(() => route.fullPath, closeCart)

watch(isOpen, (open) => { if (import.meta.client) document.body.style.overflow = open ? 'hidden' : '' })
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' })
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') closeCart() }
</script>

<template>
  <Teleport to="body">
    <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <div v-if="isOpen" class="fixed inset-0 z-50 bg-cocoa-deep/60" @click="closeCart" />
    </Transition>
    <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="translate-x-full" leave-active-class="transition duration-200 ease-in" leave-to-class="translate-x-full">
      <aside v-if="isOpen" class="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l-2 border-cocoa bg-cream" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <header class="flex items-center justify-between border-b-2 border-cocoa/15 px-5 py-4">
          <h2 class="text-2xl">Your cart <span class="text-base text-cocoa-soft">({{ count }})</span></h2>
          <button type="button" class="grid h-10 w-10 place-items-center rounded-full hover:bg-banana/40" aria-label="Close cart" @click="closeCart"><X :size="22" /></button>
        </header>

        <div v-if="!lines.length" class="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <ShoppingBag :size="44" class="text-banana-dark" />
          <p class="text-lg font-semibold">Your cart is empty.</p>
          <NuxtLink to="/#products" class="btn btn-primary" @click="closeCart">Browse the chips</NuxtLink>
        </div>

        <template v-else>
          <ul class="flex-1 divide-y divide-cocoa/15 overflow-y-auto px-5">
            <li v-for="l in lines" :key="l.key" class="flex gap-3 py-4">
              <img :src="l.product.image" :alt="l.product.name" class="h-20 w-20 shrink-0 rounded-xl border-2 border-cocoa/20 object-cover" />
              <div class="min-w-0 flex-1">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <p class="truncate font-bold">{{ l.product.name }}</p>
                    <p class="text-sm text-cocoa-soft">{{ l.variant.label }} · {{ formatPrice(l.variant.price) }}</p>
                  </div>
                  <button type="button" class="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-red-100 hover:text-red-700" :aria-label="`Remove ${l.product.name}, ${l.variant.label}`" @click="remove(l.key)"><Trash2 :size="16" /></button>
                </div>
                <div class="mt-2 flex items-center justify-between">
                  <QtyStepper :model-value="l.qty" @update:model-value="setQty(l.key, $event)" />
                  <p class="font-bold">{{ formatPrice(l.lineTotal) }}</p>
                </div>
              </div>
            </li>
          </ul>
          <footer class="space-y-2 border-t-2 border-cocoa/15 bg-white px-5 py-4">
            <div class="flex justify-between text-sm"><span>Subtotal</span><span>{{ formatPrice(subtotal) }}</span></div>
            <div class="flex justify-between text-sm"><span>Delivery</span><span>{{ site.deliveryCoverage }}</span></div>
            <div class="flex justify-between font-display text-2xl"><span>Total</span><span>{{ formatPrice(total) }}</span></div>
            <NuxtLink to="/checkout" class="btn btn-primary mt-2 w-full" @click="closeCart">Go to checkout</NuxtLink>
          </footer>
        </template>
      </aside>
    </Transition>
  </Teleport>
</template>
