// =====================================================================
//  EDIT THIS FILE to configure the website. Anything left empty ('')
//  is hidden or shown as "not set yet" on the site.
// =====================================================================
export const site = {
  name: 'Banana Chips',
  tagline: 'Homemade Banana Chips',
  descriptor: 'Crunchy · Light · Delicious', // printed on the logo

  // Currency used for all prices (data/products.ts)
  currency: { code: 'PHP', locale: 'en-PH' },
  deliveryFee: 0,
  deliveryCoverage: 'Nationwide delivery',

  showSampleNotice: false,

  // Where orders and inquiries are sent (e.g. a Formspree / Getform URL, or
  // your own API). Receives a JSON POST. If empty, orders are only kept on the
  // customer's device and shown on the confirmation screen.
  orderEndpoint: '',

  contact: {
    email: 'callejaronalyn9@gmail.com',
    phone: '0956-826-7235',
    address: 'Sta. Monica Village, San Nicolas, San Fernando, Pampanga 2000, Philippines',
    messengerUrl: '', // e.g. https://m.me/yourpage
    facebook: '',     // full URL
    instagram: ''     // full URL
  },

  about: {
    story: '',
    philosophy: '',
    mission: '',
    vision: ''
  },

  testimonials: []
}
