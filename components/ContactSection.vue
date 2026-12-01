<script setup lang="ts">
import { Mail, Phone, MapPin, MessageCircle, Facebook, Instagram, Send } from 'lucide-vue-next'
import { site } from '~/data/site'
const c = site.contact
const { sendInquiry } = useOrder()

const form = reactive({ name: '', contact: '', message: '' })
const errors = reactive<Record<string, string>>({})
const status = ref<'idle' | 'sending' | 'done'>('idle')
const sentToSeller = ref(false)

function validate() {
  errors.name = form.name.trim().length < 2 ? 'Enter your name.' : ''
  errors.contact = form.contact.trim().length < 5 ? 'Enter your phone number or email so we can reply.' : ''
  errors.message = form.message.trim().length < 5 ? 'Write your question (at least 5 characters).' : ''
  return !errors.name && !errors.contact && !errors.message
}
async function submit() {
  if (!validate()) return
  status.value = 'sending'
  sentToSeller.value = await sendInquiry({ ...form })
  status.value = 'done'
}
function reset() { Object.assign(form, { name: '', contact: '', message: '' }); status.value = 'idle' }
</script>

<template>
  <section id="contact" class="on-dark bg-cocoa-deep py-16 text-cream md:py-24">
    <div class="container-x grid gap-12 lg:grid-cols-2">
      <div v-reveal>
        <h2 class="text-4xl sm:text-5xl">Questions about our chips?</h2>
        <p class="mt-4 max-w-md text-lg text-cream/85">Ask about flavors, sizes or delivery and we will get back to you.</p>

        <ul class="mt-8 space-y-4">
          <li class="flex items-center gap-3"><Mail :size="20" class="text-banana" /><a v-if="c.email" :href="`mailto:${c.email}`" class="underline">{{ c.email }}</a><span v-else class="text-cream/60">Email not set yet</span></li>
          <li class="flex items-center gap-3"><Phone :size="20" class="text-banana" /><a v-if="c.phone" :href="`tel:${c.phone}`" class="underline">{{ c.phone }}</a><span v-else class="text-cream/60">Phone not set yet</span></li>
          <li class="flex items-center gap-3"><MapPin :size="20" class="text-banana" /><span v-if="c.address">{{ c.address }}</span><span v-else class="text-cream/60">Address not set yet</span></li>
        </ul>

        <div class="mt-8 flex flex-wrap gap-3">
          <a v-if="c.messengerUrl" :href="c.messengerUrl" target="_blank" rel="noopener" class="btn btn-primary"><MessageCircle :size="18" /> Message us</a>
          <a v-if="c.facebook" :href="c.facebook" target="_blank" rel="noopener" class="grid h-11 w-11 place-items-center rounded-full border-2 border-cream hover:bg-cream hover:text-cocoa" aria-label="Facebook"><Facebook :size="20" /></a>
          <a v-if="c.instagram" :href="c.instagram" target="_blank" rel="noopener" class="grid h-11 w-11 place-items-center rounded-full border-2 border-cream hover:bg-cream hover:text-cocoa" aria-label="Instagram"><Instagram :size="20" /></a>
        </div>
      </div>

      <div v-reveal="120" class="rounded-3xl bg-cream p-6 text-cocoa sm:p-8">
        <div v-if="status === 'done'" class="py-6 text-center" role="status">
          <h3 class="text-3xl">Message received</h3>
          <p class="mt-2 text-cocoa-soft">Thanks, {{ form.name }}. We will reply to {{ form.contact }}.</p>
          <button type="button" class="btn btn-ghost mt-6" @click="reset">Send another question</button>
        </div>
        <form v-else novalidate class="space-y-4" @submit.prevent="submit">
          <div>
            <label for="q-name" class="mb-1 block text-sm font-bold">Your name</label>
            <input id="q-name" v-model="form.name" class="field" :class="{ 'field-error': errors.name }" autocomplete="name" :aria-invalid="!!errors.name" aria-describedby="q-name-err" />
            <p id="q-name-err" class="mt-1 text-sm text-red-700">{{ errors.name }}</p>
          </div>
          <div>
            <label for="q-contact" class="mb-1 block text-sm font-bold">Phone or email</label>
            <input id="q-contact" v-model="form.contact" class="field" :class="{ 'field-error': errors.contact }" :aria-invalid="!!errors.contact" aria-describedby="q-contact-err" />
            <p id="q-contact-err" class="mt-1 text-sm text-red-700">{{ errors.contact }}</p>
          </div>
          <div>
            <label for="q-msg" class="mb-1 block text-sm font-bold">Your question</label>
            <textarea id="q-msg" v-model="form.message" rows="4" class="field" :class="{ 'field-error': errors.message }" :aria-invalid="!!errors.message" aria-describedby="q-msg-err" />
            <p id="q-msg-err" class="mt-1 text-sm text-red-700">{{ errors.message }}</p>
          </div>
          <button type="submit" class="btn btn-primary w-full" :disabled="status === 'sending'"><Send :size="18" /> {{ status === 'sending' ? 'Sending...' : 'Send question' }}</button>
        </form>
      </div>
    </div>
  </section>
</template>
