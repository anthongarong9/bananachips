import { site } from '~/data/site'
import type { CartLine } from './useCart'

export interface Customer { name: string; phone: string; address: string; notes: string }
export interface PlacedOrder {
  ref: string
  createdAt: string
  customer: Customer
  items: { name: string; size: string; qty: number; unitPrice: number; lineTotal: number }[]
  subtotal: number
  deliveryFee: number
  total: number
  paymentMethod: 'Cash on delivery'
  sentToSeller: boolean
}

async function postToSeller(payload: unknown): Promise<boolean> {
  if (!site.orderEndpoint) return false
  try {
    await $fetch(site.orderEndpoint, { method: 'POST', body: payload, headers: { Accept: 'application/json' } })
    return true
  } catch {
    return false
  }
}

function saveLocal(key: string, value: unknown) {
  try {
    const all = JSON.parse(localStorage.getItem(key) || '[]')
    all.push(value)
    localStorage.setItem(key, JSON.stringify(all))
  } catch { /* ignore */ }
}

export const useOrder = () => {
  const placed = useState<PlacedOrder | null>('placed-order', () => null)

  async function placeOrder(customer: Customer, lines: CartLine[], totals: { subtotal: number; deliveryFee: number; total: number }) {
    const order: PlacedOrder = {
      ref: makeOrderRef(),
      createdAt: new Date().toISOString(),
      customer,
      items: lines.map((l) => ({
        name: l.product.name, size: l.variant.label, qty: l.qty, unitPrice: l.variant.price, lineTotal: l.lineTotal
      })),
      ...totals,
      paymentMethod: 'Cash on delivery',
      sentToSeller: false
    }
    order.sentToSeller = await postToSeller({ type: 'order', ...order })
    saveLocal('bananachips-orders', order)
    placed.value = order
    return order
  }

  function summaryText(o: PlacedOrder) {
    const rows = o.items.map((i) => `- ${i.qty} x ${i.name} (${i.size}): ${formatPrice(i.lineTotal)}`)
    return [
      `Banana Chips order ${o.ref}`,
      ...rows,
      `Total: ${formatPrice(o.total)} (cash on delivery)`,
      `Name: ${o.customer.name}`,
      `Contact: ${o.customer.phone}`,
      `Address: ${o.customer.address}`,
      o.customer.notes ? `Notes: ${o.customer.notes}` : ''
    ].filter(Boolean).join('\n')
  }

  async function sendInquiry(data: { name: string; contact: string; message: string }) {
    const sent = await postToSeller({ type: 'inquiry', ...data, createdAt: new Date().toISOString() })
    saveLocal('bananachips-inquiries', data)
    return sent
  }

  return { placed, placeOrder, summaryText, sendInquiry }
}
