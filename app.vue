<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="sr-only z-50 rounded bg-banana px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
    <Navbar />
    <main id="main" class="flex-1"><NuxtPage /></main>
    <Footer />
    <ShoppingCart />
  </div>
</template>
