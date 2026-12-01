<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next'
const { lines, subtotal, deliveryFee, total, clear } = useCart()
const { placeOrder } = useOrder()

const form = reactive({ name: '', phone: '', address: '', notes: '' })
const errors = reactive<Record<string, string>>({ name: '', phone: '', address: '' })
const submitting = ref(false)

function validate() {
  const digits = form.phone.replace(/[^\d]/g, '')
  errors.name = form.name.trim().length < 2 ? 'Enter your full name.' : ''
  errors.phone = !/^[+\d][\d\s\-()]{6,}$/.test(form.phone.trim()) || digits.length < 7 || digits.length > 15
    ? 'Enter a valid contact number, for example 0917 123 4567.' : ''
  errors.address = form.address.trim().length < 8 ? 'Enter your full delivery address (street, barangay/area, city).' : ''
  return !errors.name && !errors.phone && !errors.address
}

async function submit() {
  if (!validate() || !lines.value.length) return
  submitting.value = true
  await placeOrder({ ...form, name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), notes: form.notes.trim() },
    lines.value, { subtotal: subtotal.value, deliveryFee: deliveryFee.value, total: total.value })
  clear()
  submitting.value = false
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <form novalidate class="space-y-4" @submit.prevent="submit">
    <div>
      <label for="c-name" class="mb-1 block text-sm font-bold">Full name</label>
      <input id="c-name" v-model="form.name" class="field" :class="{ 'field-error': errors.name }" autocomplete="name" :aria-invalid="!!errors.name" aria-describedby="c-name-err" />
      <p id="c-name-err" class="mt-1 text-sm text-red-700">{{ errors.name }}</p>
    </div>
    <div>
      <label for="c-phone" class="mb-1 block text-sm font-bold">Contact number</label>
      <input id="c-phone" v-model="form.phone" type="tel" inputmode="tel" class="field" :class="{ 'field-error': errors.phone }" autocomplete="tel" :aria-invalid="!!errors.phone" aria-describedby="c-phone-err" />
      <p id="c-phone-err" class="mt-1 text-sm text-red-700">{{ errors.phone }}</p>
    </div>
    <div>
      <label for="c-address" class="mb-1 block text-sm font-bold">Delivery address</label>
      <textarea id="c-address" v-model="form.address" rows="3" class="field" :class="{ 'field-error': errors.address }" autocomplete="street-address" :aria-invalid="!!errors.address" aria-describedby="c-address-err" />
      <p id="c-address-err" class="mt-1 text-sm text-red-700">{{ errors.address }}</p>
    </div>
    <div>
      <label for="c-notes" class="mb-1 block text-sm font-bold">Order notes <span class="font-normal text-cocoa-soft">(optional)</span></label>
      <textarea id="c-notes" v-model="form.notes" rows="2" class="field" />
    </div>
    <p class="rounded-xl bg-banana/30 px-4 py-3 text-sm">Payment is <strong>cash on delivery</strong>. No online payment is taken on this site.</p>
    <button type="submit" class="btn btn-primary w-full text-lg" :disabled="submitting || !lines.length">
      <Loader2 v-if="submitting" :size="18" class="animate-spin" />
      {{ submitting ? 'Placing order...' : 'Place order' }}
    </button>
  </form>
</template>
