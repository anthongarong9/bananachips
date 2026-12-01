import { site } from '~/data/site'

export const formatPrice = (n: number) =>
  new Intl.NumberFormat(site.currency.locale, { style: 'currency', currency: site.currency.code }).format(n)

export const makeOrderRef = () =>
  'BC-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).toUpperCase().slice(2, 5)
