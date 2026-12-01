import classic from '~/assets/images/chips-photo.jpg'
import cheese from '~/assets/images/flavor-speckled.jpg'
import barbecue from '~/assets/images/flavor-orange.jpg'

export interface Variant { id: string; label: string; weight: string; price: number }
export interface Product {
  id: string
  name: string
  description: string
  details: string
  image: string
  sample: boolean // true = name/price/size are placeholders, not confirmed info
  variants: Variant[]
}

const sampleVariants = (small: number, large: number): Variant[] => [
  { id: 'small', label: 'Small pack', weight: '100g', price: small },
  { id: 'large', label: 'Large pack', weight: '250g', price: large }
]

export const products: Product[] = [
  {
    id: 'classic',
    name: 'Classic Banana Chips',
    description: 'Golden homemade banana chips with a light, classic crunch.',
    details: 'Freshly prepared banana chips. Enjoy as a snack and store in a cool, dry place to maintain freshness.',
    image: classic,
    sample: false,
    variants: sampleVariants(60, 120)
  },
  {
    id: 'cheese',
    name: 'Cheese Banana Chips',
    description: 'A savory cheese-flavored crunch in every bite.',
    details: 'Homemade banana chips with a savory cheese-style coating. Store in a cool, dry place and keep sealed after opening.',
    image: cheese,
    sample: false,
    variants: sampleVariants(60, 120)
  },
  {
    id: 'barbecue',
    name: 'Barbecue Banana Chips',
    description: 'A smoky, savory barbecue flavor with a delicious crunch.',
    details: 'Homemade banana chips with a smoky barbecue-style seasoning. Store in a cool, dry place and keep sealed after opening.',
    image: barbecue,
    sample: false,
    variants: sampleVariants(60, 120)
  }
]

export const getProduct = (id: string) => products.find((p) => p.id === id)
