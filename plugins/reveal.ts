// v-reveal: fades an element in once when it scrolls into view.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({ class: 'reveal' }),
    mounted(el: HTMLElement, binding) {
      if (binding.value) el.style.transitionDelay = `${binding.value}ms`
      if (!('IntersectionObserver' in window)) return el.classList.add('is-in')
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() }
        })
      }, { threshold: 0.12 })
      io.observe(el)
    }
  })
})
