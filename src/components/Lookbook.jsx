import { useRef, useState } from 'react'
import { LOOKS } from '../data/content.js'
import { useFrame } from '../lib/motion.js'
import { RM, img } from '../lib/utils.js'
import { Arrow, ArrowLeft } from './Icons.jsx'

/** Sahifa pastga aylantirilganda gorizontal suriladigan lookbook. */
export default function Lookbook() {
  const sec = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const [num, setNum] = useState(1)

  useFrame(() => {
    if (RM) return
    if (innerWidth <= 900) {
      if (track.current.style.transform) track.current.style.transform = ''
      return
    }
    const r = sec.current.getBoundingClientRect()
    const p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)))
    const max = track.current.scrollWidth - innerWidth
    track.current.style.transform = `translateX(${-p * max}px)`
    bar.current.style.transform = `scaleX(${p})`
    const n = Math.min(6, Math.max(1, Math.round(p * 5) + 1))
    setNum((o) => (o === n ? o : n))
    track.current.querySelectorAll('.look img').forEach((im) => {
      const b = im.getBoundingClientRect()
      const c = (b.left + b.width / 2 - innerWidth / 2) / innerWidth
      im.style.translate = `${c * -40}px 0`
    })
  })

  const step = (d) => {
    const look = track.current.querySelector('.look:not(.intro)')
    const w = look.getBoundingClientRect().width + 20
    track.current.scrollBy({ left: d * w, behavior: 'smooth' })
  }

  return (
    <section className="lb" id="lookbook" ref={sec}>
      <div className="stick">
        <div className="wrap head">
          <div><div className="kick">Lookbook</div><h2>Shahar <em>ritmi</em></h2></div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div className="cnt"><b>0{num}</b> / 06</div>
            <div className="lbnav">
              <button aria-label="Oldingi" onClick={() => step(-1)}><ArrowLeft /></button>
              <button aria-label="Keyingi" onClick={() => step(1)}><Arrow /></button>
            </div>
          </div>
        </div>
        <div
          className="track"
          ref={track}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') step(1)
            if (e.key === 'ArrowLeft') step(-1)
          }}
        >
          <div className="look intro">
            <p className="lead">Toshkent ko'chalari, Chorsu ranglari va shahar tongi — kolleksiya kundalik hayot uchun yaratilgan. Pastga aylantiring.</p>
          </div>
          {LOOKS.map(([im, a, b]) => (
            <figure key={im} className="look" style={{ marginInline: 0, marginBottom: 0 }}>
              <div className="im"><img src={img(im)} alt={`${a}: ${b}`} loading="lazy" /></div>
              <figcaption className="lc"><b style={{ fontWeight: 500 }}>{a}</b><span>{b}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="lbbar"><i ref={bar} /></div>
      </div>
    </section>
  )
}
