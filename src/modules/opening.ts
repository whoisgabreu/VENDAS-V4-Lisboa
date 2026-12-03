import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { $, $$, finePointer, reducedMotion } from '../lib/dom'
import { store } from '../lib/store'
import { companyFromSlug } from '../lib/slug'
import { startScroll } from './smooth'

/**
 * Abertura com a foto do cubo V4. O nome da empresa vem de ?cliente=slug,
 * personaliza a tela e já preenche a proposta.
 */
export function initOpening() {
  const sec = $('.open')
  const chip = $('[data-open-client]')
  const nameEl = $('[data-client-name]')

  const paintClient = (name: string) => {
    chip.hidden = !name
    nameEl.textContent = name
  }
  store.on((s, prev) => {
    if (s.company !== prev.company && sec.dataset.state === 'welcome') paintClient(s.company)
  }, false)

  // Foto acompanha o mouse
  if (finePointer() && !reducedMotion()) {
    const img = $('.open__photo img')
    const x = gsap.quickTo(img, 'x', { duration: 1.2, ease: 'power3.out' })
    const y = gsap.quickTo(img, 'y', { duration: 1.2, ease: 'power3.out' })
    sec.addEventListener('pointermove', (e) => {
      x((e.clientX / window.innerWidth - 0.5) * -26)
      y((e.clientY / window.innerHeight - 0.5) * -18)
    })
  }

  const name = companyFromSlug()
  if (name) {
    store.set({ company: name })
    paintClient(name)
  }

  return { reveal }
}

/** Revela a abertura depois do loader e libera o scroll. */
function reveal() {
  startScroll()

  if (reducedMotion()) {
    ScrollTrigger.refresh()
    return
  }

  const panelBits = $$('.open__note, .open__lead, .open__by, .open__client')
  const titleBits = $$('.open__title > span')
  const photo = $('.open__photo img')

  gsap
    .timeline({ defaults: { ease: 'expo.out' }, onComplete: () => ScrollTrigger.refresh() })
    .fromTo(photo, { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 })
    .from(panelBits, { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, '-=1.1')
    .from(titleBits, { yPercent: 110, duration: 1.2, stagger: 0.08 }, '<0.1')
}
