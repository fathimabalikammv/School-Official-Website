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

function bandTargets(band) {
  return [...band.children].flatMap((el) => {
    if (el.matches('h1, .page-title, .display')) return []
    if (el.querySelector('h1, .page-title, .display, .row-link')) {
      return [...el.children].filter(
        (child) => !child.matches('h1, .page-title, .display, .row-link') && !child.querySelector('.row-link'),
      )
    }
    return [el]
  })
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
  const desk = window.matchMedia('(min-width: 1100px)').matches
  const ctx = gsap.context(() => {
    const photo = root.querySelector('.photo-frame')
    if (photo && desk) {
      gsap.to(photo, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
    }
    root.querySelectorAll('.hero-copy > *:not(h1):not(.display)').forEach((el) => {
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: 'power2.out' })
    })
    root.querySelectorAll('.band').forEach((band) => {
      const targets = bandTargets(band)
      if (!targets.length) return
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: band, start: 'top 92%', once: true },
      })
      timeline.fromTo(
        targets,
        { opacity: 0 },
        { opacity: 1, duration: 0.18, ease: 'power2.out', immediateRender: false },
        0,
      )
      timeline.fromTo(
        targets,
        { y: 12 },
        { y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false },
        0,
      )
    })
    root.querySelectorAll('[data-count]').forEach((el) => {
      const finalText = el.textContent.trim()
      const target = Number(finalText.replace(/,/g, ''))
      if (!Number.isFinite(target)) return
      const proxy = { n: 0 }
      gsap.to(proxy, {
        n: target,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = String(Math.round(proxy.n))
        },
        onComplete: () => {
          el.textContent = finalText
        },
      })
    })
  }, root)
  return () => ctx.revert()
}
