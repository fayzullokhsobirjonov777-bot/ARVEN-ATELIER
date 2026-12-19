import { useEffect, useRef, useState } from 'react'
import { useShop } from '../context/ShopContext.jsx'
import { RM, countTo } from '../lib/utils.js'
import { Arrow } from './Icons.jsx'

const CLIPS = [
  ['vid/hero-1.mp4', 'Tanlov'],
  ['vid/hero-2.mp4', 'Trikotaj'],
  ['vid/hero-3.mp4', 'Butik']
]

/** Orqa fonda navbatma-navbat almashuvchi uchta video va boshqaruv paneli. */
function useHeroVideo(ready) {
  const vids = useRef([])
  const bars = useRef([])
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(RM)
  const state = useRef({ vi: 0, paused: RM })

  const load = (v) => {
    if (v && !v.getAttribute('src') && v.dataset.src) {
      v.src = v.dataset.src
      v.load()
    }
  }
  const play = (v) => {
    const pr = v.play()
    pr && pr.catch(() => {})
  }
  const show = (i) => {
    const list = vids.current
    const prev = list[state.current.vi]
    state.current.vi = i
    setActive(i)
    const v = list[i]
    load(v)
    load(list[(i + 1) % list.length])
    try { v.currentTime = 0 } catch { /* hali yuklanmagan */ }
    if (!state.current.paused) play(v)
    list.forEach((x) => x !== v && x.classList.remove('on'))
    v.classList.remove('on')
    void v.offsetWidth
    v.classList.add('on')
    if (prev && prev !== v) setTimeout(() => prev !== list[state.current.vi] && prev.pause(), 1700)
    bars.current.forEach((b, j) => { if (j >= i && b) b.style.width = '0' })
  }

  useEffect(() => {
    const list = vids.current
    const offs = list.map((v, i) => {
      const onTime = () => {
        if (i !== state.current.vi || !v.duration) return
        if (bars.current[i]) bars.current[i].style.width = (v.currentTime / v.duration) * 100 + '%'
        if (v.currentTime > v.duration - 1.4 && !v._next) {
          v._next = 1
          show((i + 1) % list.length)
          setTimeout(() => { v._next = 0 }, 2000)
        }
      }
      v.addEventListener('timeupdate', onTime)
      return () => v.removeEventListener('timeupdate', onTime)
    })
    const onVis = () => {
      const v = list[state.current.vi]
      if (document.hidden) v.pause()
      else if (!state.current.paused) play(v)
    }
    document.addEventListener('visibilitychange', onVis)
    if (RM) list[0].classList.add('on')
    return () => {
      offs.forEach((f) => f())
      document.removeEventListener('visibilitychange', onVis)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (ready && !RM) show(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready])

  const togglePause = () => {
    const p = !state.current.paused
    state.current.paused = p
    setPaused(p)
    const v = vids.current[state.current.vi]
    p ? v.pause() : play(v)
  }

  return { vids, bars, active, paused, show, togglePause }
}

export default function Hero() {
  const { ready, openQuick } = useShop()
  const root = useRef(null)
  const { vids, bars, active, paused, show, togglePause } = useHeroVideo(ready)

  useEffect(() => {
    if (!ready) return
    const t = []
    t.push(setTimeout(() => {
      root.current.querySelector('h1').classList.add('in')
      root.current.querySelectorAll('.rv,.ri').forEach((e, i) => t.push(setTimeout(() => e.classList.add('in'), i * 120)))
      t.push(setTimeout(() => root.current.querySelectorAll('[data-count]').forEach((c) => countTo(c, +c.dataset.count, 2000)), 700))
    }, 350))
    return () => t.forEach(clearTimeout)
  }, [ready])

  return (
    <section className="hero" ref={root}>
      <div className="wrap hgrid">
        <div>
          <div className="kick rv">Kuz — Qish 2026 kolleksiyasi</div>
          <h1>
            <span className="ln"><span>Jimjit</span></span>
            <span className="ln"><span><em>hashamat</em></span></span>
            <span className="ln"><span>san'ati</span></span>
          </h1>
          <p className="lead rv">Italyan juni, Mo'g'uliston kashmiri va qo'lda ishlangan charm. Toshkentdagi atelyemizda har bir buyum siz uchun bichiladi va tikiladi.</p>
          <div className="ctas rv">
            <a href="#dokon" className="btn fill mag">Kolleksiyani ko'rish <Arrow /></a>
            <a href="#olchamlar" className="btn line mag">O'lchamimni topish</a>
          </div>
          <div className="hstats rv">
            <div><b data-count="54">0</b><span>soat qo'l mehnati — bitta paltoda</span></div>
            <div><b data-count="7">0</b><span>tabiiy material</span></div>
            <div><b data-count="14">0</b><span>kun qaytarish muddati</span></div>
          </div>
        </div>
        <div className="hside">
          <div className="badge-rot" data-speed="0.2">
            <svg viewBox="0 0 132 132">
              <defs><path id="circ" d="M66,66 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" /></defs>
              <text><textPath href="#circ">ARVEN · ATELIER · TOSHKENT · 2026 ·</textPath></text>
            </svg>
            <i><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></i>
          </div>
          <button className="fcard" aria-label="Bordo kashmir paltoni ko'rish" onClick={() => openQuick('h1')}>
            <img src="img/hero.jpg" alt="" />
            <span style={{ textAlign: 'left' }}><b>Bordo kashmir palto</b><span>5 490 000 so'm</span></span>
          </button>
        </div>
      </div>

      <div className="hvid" id="hvid" aria-hidden="true">
        {CLIPS.map(([src], i) => (
          <video
            key={src}
            ref={(el) => { vids.current[i] = el }}
            muted
            playsInline
            preload={i ? 'none' : 'auto'}
            poster={i ? undefined : 'img/boutique.jpg'}
            src={i ? undefined : src}
            data-src={i ? src : undefined}
          />
        ))}
      </div>

      <div className="vctl">
        <div className="wrap">
          <button className="vplay" aria-label={paused ? 'Videoni davom ettirish' : "Videoni to'xtatish"} onClick={togglePause}>
            <svg viewBox="0 0 14 14">
              {paused
                ? <path d="M3 1l10 6-10 6z" />
                : <><rect x="2" y="1" width="3.5" height="12" /><rect x="8.5" y="1" width="3.5" height="12" /></>}
            </svg>
          </button>
          {CLIPS.map(([, label], i) => (
            <button key={label} className={'vb' + (i === active ? ' on' : '') + (i < active ? ' done' : '')} onClick={() => show(i)}>
              {label}<i><b ref={(el) => { bars.current[i] = el }} /></i>
            </button>
          ))}
          <span className="rec">Toshkent butigi · kuz 2026</span>
        </div>
      </div>
    </section>
  )
}
