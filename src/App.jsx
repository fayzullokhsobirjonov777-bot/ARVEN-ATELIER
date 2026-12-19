import { useEffect } from 'react'
import { useShop } from './context/ShopContext.jsx'
import { onFrame, revealStatic } from './lib/motion.js'
import { FINE, RM } from './lib/utils.js'
import Preloader from './components/Preloader.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Shop from './components/Shop.jsx'
import Materials from './components/Materials.jsx'
import ShoeAnatomy from './components/ShoeAnatomy.jsx'
import Sizes from './components/Sizes.jsx'
import Lookbook from './components/Lookbook.jsx'
import { Atelier, Categories, Footer, Marquee, Newsletter, Services, Spotlight } from './components/Sections.jsx'
import { Backdrop, CartDrawer, QuickView, SearchOverlay, Toast } from './components/Overlays.jsx'

/** Sahifa bo'ylab umumiy effektlar: aylantirish chizig'i, sarlavha, qiyshayish, parallaks. */
function useScrollEffects(layerRef) {
  useEffect(() => {
    const hdr = document.getElementById('hdr')
    const prog = document.getElementById('prog')
    const skews = [...document.querySelectorAll('.skew')]
    const par = [...document.querySelectorAll('[data-speed]')]
    let lastY = scrollY
    let skew = 0
    return onFrame(() => {
      const y = scrollY
      const dh = document.documentElement.scrollHeight - innerHeight
      prog.style.transform = `scaleX(${dh > 0 ? y / dh : 0})`
      hdr.classList.toggle('solid', y > 40)
      if (Math.abs(y - lastY) > 4) hdr.classList.toggle('hide', y > lastY && y > 300 && !layerRef.current)
      const vel = y - lastY
      lastY = y
      if (RM) return
      skew += (Math.max(-6, Math.min(6, vel * 0.12)) - skew) * 0.1
      skews.forEach((s) => { s.style.transform = `skewY(${-skew * 0.35}deg)` })
      par.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > innerHeight + 200) return
        const c = r.top + r.height / 2 - innerHeight / 2
        el.style.translate = `0 ${c * +el.dataset.speed}px`
      })
    })
  }, [layerRef])
}

/** Ekranga kirganda paydo bo'ladigan statik elementlarni kuzatishga oladi. */
function useStaticReveal() {
  useEffect(() => {
    const sel = '.rv,.ri,.ln,.mega,.panel,h2'
    document.querySelectorAll(sel).forEach((el) => {
      if (el.closest('.hero') || el.closest('.card')) return
      revealStatic(el)
    })
  }, [])
}

/** Tugmalarning kursorga tortilishi va kartochkalarning 3D og'ishi. */
function usePointerEffects() {
  useEffect(() => {
    if (!FINE || RM) return
    const offs = []
    const on = (el, type, fn) => {
      el.addEventListener(type, fn)
      offs.push(() => el.removeEventListener(type, fn))
    }
    document.querySelectorAll('.mag').forEach((b) => {
      on(b, 'pointermove', (e) => {
        const r = b.getBoundingClientRect()
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`
      })
      on(b, 'pointerleave', () => {
        b.style.transition = 'transform .7s cubic-bezier(.16,1,.3,1),color .5s'
        b.style.transform = ''
        setTimeout(() => { b.style.transition = '' }, 700)
      })
    })
    document.querySelectorAll('.tilt').forEach((c) => {
      on(c, 'pointermove', (e) => {
        const r = c.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        c.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`
      })
      on(c, 'pointerleave', () => { c.style.transform = '' })
    })
    return () => offs.forEach((f) => f())
  }, [])
}

export default function App() {
  const { layerRef } = useShop()
  useScrollEffects(layerRef)
  useStaticReveal()
  usePointerEffects()

  return (
    <>
      <Preloader />
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Categories />
        <Shop />
        <Marquee second />
        <Atelier />
        <Materials />
        <Spotlight />
        <ShoeAnatomy />
        <Sizes />
        <Lookbook />
        <Services />
        <Newsletter />
      </main>
      <Footer />
      <Backdrop />
      <CartDrawer />
      <QuickView />
      <SearchOverlay />
      <Toast />
    </>
  )
}
