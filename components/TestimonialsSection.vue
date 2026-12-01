<script setup lang="ts">
import { Quote } from 'lucide-vue-next'
import { site } from '~/data/site'
</script>

<template>
  <section class="py-16 md:py-24">
    <div class="container-x">
      <h2 class="text-4xl sm:text-5xl">What customers say</h2>
      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <figure v-for="(t, i) in site.testimonials" :key="i" v-reveal="i * 80" class="rounded-3xl border-2 p-6" :class="t.placeholder ? 'border-dashed border-cocoa/40 bg-white/50' : 'border-cocoa bg-white'">
          <Quote :size="28" class="text-banana-dark" />
          <blockquote class="mt-3 leading-relaxed">{{ t.text }}</blockquote>
          <figcaption class="mt-4 flex items-center gap-2 text-sm font-bold">
            {{ t.name }} <span v-if="t.placeholder" class="sample-tag">Placeholder</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
