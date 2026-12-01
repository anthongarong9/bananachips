// Restores the cart from localStorage after hydration and keeps it saved.
const KEY = 'bananachips-cart-v1'
export default defineNuxtPlugin((nuxtApp) => {
  const items = useState<{ productId: string; variantId: string; qty: number }[]>('cart-items', () => [])
  nuxtApp.hook('app:mounted', () => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) items.value = JSON.parse(raw)
    } catch { /* ignore corrupt data */ }
    watch(items, (v) => {
      try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* storage full or blocked */ }
    }, { deep: true })
  })
})
