import type { Config } from 'tailwindcss'

// Palette sampled from the Banana Chips logo and product photos.
export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: '#FFF6DA', deep: '#FBE9A8' },
        banana: { DEFAULT: '#F4B823', dark: '#D99A0B', light: '#FCD966' },
        cocoa: { DEFAULT: '#4B2512', deep: '#2E160A', soft: '#7A4A2B' },
        leaf: '#3F7A33',
        crisp: '#E0701C'
      },
      fontFamily: {
        display: ['"Lilita One"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif']
      }
    }
  }
}
