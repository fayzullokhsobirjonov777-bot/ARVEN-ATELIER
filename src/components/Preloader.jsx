import { useEffect, useRef, useState } from 'react'
import { useShop } from '../context/ShopContext.jsx'
import { RM } from '../lib/utils.js'

/** Ochilish pardasi: ARVEN harflari, foiz va ikkiga bo'linib ochiluvchi parda. */
export default function Preloader() {
  const { setReady } = useShop()
  const [pct, setPct] = useState(0)
  const [stage, setStage] = useState(RM ? 'gone' : 'load') // load → done → gone
  const target = useRef(0)

  useEffect(() => {
    if (RM) {
      setReady(true)
      return
    }
    const imgs = [...document.querySelectorAll('img')].filter((i) => i.loading !== 'lazy').slice(0, 4)
    let done = 0
    let total = imgs.length || 1
    const bump = () => {
      done++
      target.current = Math.round((done / total) * 100)
    }
    const v0 = document.querySelector('#hvid video')
    if (v0) {
      total++
      if (v0.readyState >= 3) bump()
      else v0.addEventListener('canplay', bump, { once: true })
    }
    imgs.forEach((i) => {
      if (i.complete) bump()
      else {
        i.addEventListener('load', bump, { once: true })
        i.addEventListener('error', bump, { once: true })
      }
    })
    const t0 = performance.now()
    let timer
    const timers = []
    const tick = () => {
      const el = performance.now() - t0
      const cap = target.current >= 100 || el > 4000 ? 100 : 90
      const v = Math.min(cap, Math.round((el / 1500) * 100))
      setPct(v)
      if (v >= 100) {
        setStage('done')
        setReady(true)
        timers.push(setTimeout(() => setStage('gone'), 1500))
        return
      }
      timer = setTimeout(tick, 30)
    }
    tick()
    return () => {
      clearTimeout(timer)
      timers.forEach(clearTimeout)
    }
  }, [setReady])

  const cls = stage === 'load' ? '' : stage === 'done' ? 'done' : 'done gone'
  return (
    <div id="pre" className={cls} aria-hidden="true">
      <div className="half top" />
      <div className="half bot" />
      <div className="mid">
        <div className="word">
          {'ARVEN'.split('').map((ch, i) => (
            <span key={i} style={i ? { animationDelay: `${i * 0.07}s` } : undefined}>{ch}</span>
          ))}
        </div>
        <div className="bar"><i style={{ width: pct + '%' }} /></div>
        <div className="num"><span>{pct}</span>%</div>
      </div>
    </div>
  )
}
