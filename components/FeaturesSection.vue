<script setup lang="ts">
import { Wheat, Feather, Smile, Clock, Palette } from 'lucide-vue-next'

// Every point here comes from the logo or the product photos, nothing invented.
const features = [
  { icon: Wheat, title: 'Crunchy', text: 'Thin banana slices with a satisfying snap.' },
  { icon: Feather, title: 'Light', text: 'An easy bite you can keep reaching for.' },
  { icon: Smile, title: 'Delicious', text: 'Sweet banana flavor in every chip.' },
  { icon: Palette, title: 'Three flavors', text: 'Choose Classic, Cheese or Barbecue.' },
  { icon: Clock, title: 'Anytime snack', text: 'For study sessions, school breaks, movie nights or whenever.' }
]
</script>

<template>
  <section class="py-16 md:py-24">
    <div class="container-x">
      <h2 class="max-w-xl text-4xl sm:text-5xl">Why people reach for another handful</h2>
      <ul class="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        <li v-for="(f, i) in features" :key="f.title" v-reveal="i * 70">
          <span class="grid h-14 w-14 place-items-center rounded-2xl bg-banana text-cocoa" style="box-shadow: 3px 3px 0 #4B2512"><component :is="f.icon" :size="26" /></span>
          <h3 class="mt-4 text-2xl">{{ f.title }}</h3>
          <p class="mt-1 text-sm leading-relaxed text-cocoa-soft">{{ f.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
