import { getProduct, type Product, type Variant } from '~/data/products'
import { site } from '~/data/site'

interface StoredItem { productId: string; variantId: string; qty: number }
export interface CartLine extends StoredItem { key: string; product: Product; variant: Variant; lineTotal: number }

export const useCart = () => {
  const items = useState<StoredItem[]>('cart-items', () => [])
  const isOpen = useState('cart-open', () => false)

  // Names, images and prices are always read from data/products.ts, never stored.
  const lines = computed<CartLine[]>(() =>
    items.value.flatMap((i) => {
      const product = getProduct(i.productId)
      const variant = product?.variants.find((v) => v.id === i.variantId)
      return product && variant
        ? [{ ...i, key: `${i.productId}:${i.variantId}`, product, variant, lineTotal: variant.price * i.qty }]
        : []
    })
  )
  const count = computed(() => lines.value.reduce((n, l) => n + l.qty, 0))
  const subtotal = computed(() => lines.value.reduce((n, l) => n + l.lineTotal, 0))
  const deliveryFee = computed(() => (lines.value.length ? site.deliveryFee : 0))
  const total = computed(() => subtotal.value + deliveryFee.value)

  const clamp = (q: number) => Math.min(99, Math.max(1, Math.round(q) || 1))

  function add(productId: string, variantId: string, qty = 1) {
    const existing = items.value.find((i) => i.productId === productId && i.variantId === variantId)
    if (existing) existing.qty = clamp(existing.qty + qty)
    else items.value.push({ productId, variantId, qty: clamp(qty) })
  }
  function setQty(key: string, qty: number) {
    const [productId, variantId] = key.split(':')
    const item = items.value.find((i) => i.productId === productId && i.variantId === variantId)
    if (item) item.qty = clamp(qty)
  }
  function remove(key: string) {
    const [productId, variantId] = key.split(':')
    items.value = items.value.filter((i) => !(i.productId === productId && i.variantId === variantId))
  }
  const clear = () => { items.value = [] }
  const openCart = () => { isOpen.value = true }
  const closeCart = () => { isOpen.value = false }

  return { items, lines, count, subtotal, deliveryFee, total, add, setQty, remove, clear, isOpen, openCart, closeCart }
}
