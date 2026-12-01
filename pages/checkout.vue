<script setup lang="ts">
import { Copy, Check, CircleCheck, Mail, MessageCircle } from 'lucide-vue-next'
import { site } from '~/data/site'

useHead({ title: 'Checkout | Banana Chips' })
const { lines, subtotal, deliveryFee, total, setQty, remove } = useCart()
const { placed, summaryText } = useOrder()

// Leaving the confirmation and coming back later should show a fresh checkout.
onBeforeRouteLeave(() => { placed.value = null })

const copied = ref(false)
async function copy() {
  if (!placed.value) return
  try { await navigator.clipboard.writeText(summaryText(placed.value)); copied.value = true; setTimeout(() => (copied.value = false), 1800) } catch { /* clipboard blocked */ }
}
const c = site.contact
const mailLink = computed(() => placed.value && c.email
  ? `mailto:${c.email}?subject=${encodeURIComponent('Order ' + placed.value.ref)}&body=${encodeURIComponent(summaryText(placed.value))}` : '')
</script>

<template>
  <section class="py-10 md:py-16">
    <div class="container-x">
      <!-- Confirmation -->
      <div v-if="placed" class="mx-auto max-w-2xl rounded-3xl border-2 border-cocoa bg-white p-6 sm:p-10" role="status">
        <CircleCheck :size="48" class="text-leaf" />
        <h1 class="mt-3 text-4xl sm:text-5xl">Order placed</h1>
        <p class="mt-2 text-lg">Thank you, {{ placed.customer.name }}. Your order reference is <strong>{{ placed.ref }}</strong>.</p>
        <p class="mt-2 text-cocoa-soft">
          <template v-if="placed.sentToSeller">We received your order and will contact you at {{ placed.customer.phone }} to confirm delivery. Payment is cash on delivery.</template>
          <template v-else>Keep this reference and send the order summary to us using the buttons below so we can confirm delivery. Payment is cash on delivery.</template>
        </p>

        <ul class="mt-6 divide-y divide-cocoa/15 rounded-2xl border-2 border-cocoa/20">
          <li v-for="(i, idx) in placed.items" :key="idx" class="flex justify-between gap-3 px-4 py-3 text-sm">
            <span>{{ i.qty }} × {{ i.name }} <span class="text-cocoa-soft">({{ i.size }})</span></span><strong>{{ formatPrice(i.lineTotal) }}</strong>
          </li>
          <li class="flex justify-between bg-cream px-4 py-3 font-display text-xl"><span>Total</span><span>{{ formatPrice(placed.total) }}</span></li>
        </ul>
        <p class="mt-3 text-sm text-cocoa-soft">Deliver to: {{ placed.customer.address }}</p>

        <div class="mt-6 flex flex-wrap gap-3">
          <button type="button" class="btn btn-ghost" @click="copy"><Check v-if="copied" :size="18" /><Copy v-else :size="18" /> {{ copied ? 'Copied' : 'Copy order summary' }}</button>
          <a v-if="!placed.sentToSeller && mailLink" :href="mailLink" class="btn btn-ghost"><Mail :size="18" /> Email order</a>
          <a v-if="!placed.sentToSeller && c.messengerUrl" :href="c.messengerUrl" target="_blank" rel="noopener" class="btn btn-ghost"><MessageCircle :size="18" /> Open Messenger</a>
          <NuxtLink to="/products" class="btn btn-primary">Keep shopping</NuxtLink>
        </div>
      </div>

      <!-- Empty -->
      <div v-else-if="!lines.length" class="mx-auto max-w-md py-16 text-center">
        <h1 class="text-4xl">Your cart is empty</h1>
        <p class="mt-3 text-cocoa-soft">Add some banana chips first, then come back to check out.</p>
        <NuxtLink to="/products" class="btn btn-primary mt-6">Browse the chips</NuxtLink>
      </div>

      <!-- Checkout -->
      <div v-else>
        <h1 class="text-5xl sm:text-6xl">Checkout</h1>
        <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div class="order-2 rounded-3xl border-2 border-cocoa bg-white p-6 sm:p-8 lg:order-1">
            <h2 class="mb-4 text-2xl">Your details</h2>
            <CheckoutForm />
          </div>

          <aside class="order-1 rounded-3xl border-2 border-cocoa bg-cream-deep p-5 lg:order-2 lg:sticky lg:top-24">
            <h2 class="mb-2 text-2xl">Order summary</h2>
            <ul class="divide-y divide-cocoa/15">
              <li v-for="l in lines" :key="l.key" class="py-3">
                <div class="flex justify-between gap-2 text-sm"><span class="font-bold">{{ l.product.name }} <span class="font-normal text-cocoa-soft">({{ l.variant.label }})</span></span><span>{{ formatPrice(l.lineTotal) }}</span></div>
                <div class="mt-2 flex items-center justify-between">
                  <QtyStepper :model-value="l.qty" @update:model-value="setQty(l.key, $event)" />
                  <button type="button" class="text-sm font-semibold underline hover:text-red-700" @click="remove(l.key)">Remove</button>
                </div>
              </li>
            </ul>
            <dl class="mt-3 space-y-1 border-t-2 border-cocoa/20 pt-3 text-sm">
              <div class="flex justify-between"><dt>Subtotal</dt><dd>{{ formatPrice(subtotal) }}</dd></div>
              <div class="flex justify-between"><dt>Delivery</dt><dd>{{ site.deliveryCoverage }}</dd></div>
              <div class="flex justify-between pt-1 font-display text-2xl"><dt>Total</dt><dd>{{ formatPrice(total) }}</dd></div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  </section>
</template>
