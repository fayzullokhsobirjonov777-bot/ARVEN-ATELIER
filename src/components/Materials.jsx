import { useEffect, useRef, useState } from 'react'
import { MATERIALS } from '../data/content.js'
import { countTo, img } from '../lib/utils.js'
import { CARE } from './Icons.jsx'

function MaterialInfo({ m }) {
  const box = useRef(null)
  useEffect(() => {
    let id2
    const id = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => {
        box.current.querySelectorAll('.prop').forEach((pr, k) => {
          const v = m.s[k][1]
          pr.querySelector('i').style.width = v + '%'
          countTo(pr.querySelector('b'), v, 1100, '%')
        })
      })
    })
    return () => {
      cancelAnimationFrame(id)
      cancelAnimationFrame(id2)
    }
  }, [m])
  return (
    <div ref={box}>
      <h3>{m.k}</h3>
      <div className="org">{m.o}</div>
      <p>{m.d}</p>
      <div className="props">
        {m.s.map(([label]) => (
          <div className="prop" key={label}>
            <div className="row"><span>{label}</span><b>0</b></div>
            <div className="tr"><i /></div>
          </div>
        ))}
      </div>
      <div className="care">
        {m.c.map(([icon, label]) => <span key={label}>{CARE[icon]}{label}</span>)}
      </div>
    </div>
  )
}

export default function Materials() {
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState(-1)
  const [info, setInfo] = useState(0) // matn biroz kechikib almashadi
  const [swap, setSwap] = useState(false)
  const stage = useRef(null)
  const lens = useRef(null)

  const select = (i) => {
    if (i === cur) return
    setPrev(cur)
    setCur(i)
  }

  useEffect(() => {
    if (cur === info) return
    setSwap(true)
    const t = setTimeout(() => {
      setInfo(cur)
      setSwap(false)
    }, 300)
    return () => clearTimeout(t)
  }, [cur, info])

  const moveLens = (e) => {
    const r = stage.current.getBoundingClientRect()
    const l = lens.current
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const z = 2.6
    l.style.left = x - 75 + 'px'
    l.style.top = y - 75 + 'px'
    l.style.backgroundSize = `${r.width * z}px ${r.height * z}px`
    l.style.backgroundPosition = `${-(x * z - 75)}px ${-(y * z - 75)}px`
  }

  return (
    <section className="mats" id="materiallar">
      <div className="wrap">
        <div className="shead">
          <div>
            <div className="kick rv">Materiallar</div>
            <h2><span className="ln"><span>Tolasigacha</span></span><span className="ln"><span><em>halol</em></span></span></h2>
          </div>
          <p className="lead rv">Biz faqat tabiiy tolalar bilan ishlaymiz. Materialni tanlang — kelib chiqishi, xususiyatlari va parvarish qoidalari ko'rinadi. Rasm ustida lupa bilan tolani ko'ring.</p>
        </div>
        <div className="mgrid">
          <ul className="mlist">
            {MATERIALS.map((m, i) => (
              <li key={m.k}>
                <button className={i === cur ? 'on' : ''} onClick={() => select(i)}>
                  {m.k}<small>{m.o.split(' · ')[0]}</small>
                </button>
              </li>
            ))}
          </ul>
          <div className="mstage" ref={stage} onPointerMove={moveLens}>
            {MATERIALS.map((m, i) => (
              <img
                key={m.k}
                src={img(m.img)}
                alt={`${m.k} materiali`}
                loading="lazy"
                className={i === cur ? 'on' : i === prev ? 'old' : undefined}
              />
            ))}
            <div className="lens" ref={lens} style={{ backgroundImage: `url(${img(MATERIALS[cur].img)})` }} />
            <span className="hint">Tolani kattalashtirish uchun kursorni olib boring</span>
          </div>
          <div className={'minfo' + (swap ? ' swap' : '')}>
            <MaterialInfo key={info} m={MATERIALS[info]} />
          </div>
        </div>
      </div>
    </section>
  )
}
