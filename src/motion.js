let pending = 0
let timer = 0

export function beginSlow() {
  if (typeof window === 'undefined') return
  pending += 1
  if (pending !== 1) return
  timer = window.setTimeout(() => {
    document.documentElement.classList.add('is-slow')
  }, 300)
}

export function endSlow() {
  if (typeof window === 'undefined') return
  pending = Math.max(0, pending - 1)
  if (pending !== 0) return
  window.clearTimeout(timer)
  document.documentElement.classList.remove('is-slow')
}

function bandPieces(band) {
  const cards = [
    ...band.querySelectorAll(
      '.stat-card, .news-card, .notice-row-card, .event-card, .path-card, .gallery-tile, .gallery-tile-lg, .vm-card, .download-row, .achievement-item, .notice-card, .news-card-lg, .calendar-row, .row-link, .fact-row > p, .statement-grid > article, .path-grid > li, .album-grid > li, .home-columns > div, .principal, .notice-form, .empty-block, .sitemap-list > li',
    ),
  ]
  const loose = cards.filter((el) => el.matches('.home-columns > div') || !el.closest('.home-columns'))
  if (loose.length) return loose
  return [...band.children].filter((el) => !el.matches('h1, .page-title, .display, .ph-block, .ph-cards'))
}

export async function playMotion(root) {
  if (!root || typeof window === 'undefined') return () => {}
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    document.documentElement.classList.remove('motion')
    return () => {}
  }
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)
  const ctx = gsap.context(() => {
    root.querySelectorAll('.band').forEach((band) => {
      const targets = bandPieces(band)
      if (!targets.length) return
      gsap.fromTo(
        targets,
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: band, start: 'top 88%', once: true },
        },
      )
    })
    root.querySelectorAll('[data-count]').forEach((el) => {
      const finalText = el.textContent.trim()
      const target = Number(finalText.replace(/,/g, ''))
      if (!Number.isFinite(target)) return
      const proxy = { n: 0 }
      gsap.to(proxy, {
        n: target,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(proxy.n))
        },
        onComplete: () => {
          el.textContent = finalText
        },
      })
    })
  }, root)
  requestAnimationFrame(() => {
    ScrollTrigger.clearScrollMemory('manual')
    ScrollTrigger.refresh()
    const scrolling = document.scrollingElement || document.documentElement
    const previous = scrolling.style.scrollBehavior
    scrolling.style.scrollBehavior = 'auto'
    if (!window.location.hash) {
      scrolling.scrollTop = 0
      window.scrollTo(0, 0)
    }
    scrolling.style.scrollBehavior = previous
  })
  return () => ctx.revert()
}
