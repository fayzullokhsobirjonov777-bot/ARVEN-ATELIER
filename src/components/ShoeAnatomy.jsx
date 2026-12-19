import { useEffect, useRef } from 'react'
import { RM, clamp01 as cl, smooth as sm } from '../lib/utils.js'
import { onFrame } from '../lib/motion.js'

export const LAYERS = [
  ['Ustki charm', '#8a5530', "Italyan buzoq charmi, 1,4 mm, qo'lda bichilgan"],
  ['Astar', '#d8c3a0', 'Nafas oluvchi echki charmi, terni yutadi'],
  ['Ichki taglik', '#c7a57a', "Qalin charm — vaqt o'tib oyoq shakliga moslashadi"],
  ['Velt', '#3b2416', "Goodyear velt: ustki qism va tagcharmni bog'lovchi chok"],
  ["Probka to'ldirgich", '#b68c5a', 'Tabiiy probka — har qadamda yumshoq yostiq'],
  ["Po'lat shank", '#9aa3ab', 'Oyoq gumbazini ushlab turuvchi po\'lat plastina'],
  ['Tashqi taglik', '#2b1b13', 'Oshlangan charm tagcharm, qayta almashtiriladi'],
  ['Poshna', '#5a3820', 'Qatlamli charm poshna va rezina tovon']
]

/**
 * Poyabzal anatomiyasi: sahifa aylantirilganda tufli 8 qatlamga ajraladi.
 * Qatlam ustiga kursor olib borilsa, u o'ziga xos animatsiya bilan jonlanadi.
 * Animatsiya har kadrda yangilangani uchun DOM to'g'ridan-to'g'ri o'zgartiriladi.
 */
export default function ShoeAnatomy() {
  const secRef = useRef(null)
  const svgRef = useRef(null)
  const listRef = useRef(null)
  const txtRef = useRef(null)
  const barRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const sec = secRef.current
    const svg = svgRef.current
    const lays = [...svg.querySelectorAll('.lay')]
    const lts = [...svg.querySelectorAll('.lt')]
    const lyEls = [...listRef.current.querySelectorAll('.ly')]
    const shadow = svg.querySelector('#shoeShadow')
    let hover = -1
    let manual = RM ? 1 : -1
    let last = ''

    const render = (e, act) => {
      const key = e.toFixed(3) + '|' + act
      if (key === last) return
      last = key
      lays.forEach((g) => {
        const off = +g.dataset.off
        const y = 300 + (-80 + (off + 80) * e)
        g.setAttribute('transform', `translate(0 ${y.toFixed(1)})`)
        const on = +g.dataset.i === act
        g.classList.toggle('on', on)
        g.classList.toggle('dim', act >= 0 && (e > 0.95 || hover >= 0) && !on)
      })
      shadow.setAttribute('opacity', (1 - e * 0.8).toFixed(2))
      lts.forEach((t) => {
        const i = +t.dataset.i
        t.style.opacity = i === act && hover >= 0 ? 1 : cl((e - 0.55) / 0.35 - i * 0.04)
        t.classList.toggle('on', i === act)
      })
      lyEls.forEach((l, i) => l.classList.toggle('on', i === act))
      barRef.current.style.transform = `scaleX(${e})`
      txtRef.current.textContent = e < 0.05 ? "Yig'ilgan" : e > 0.95 ? '8 qatlamga ajratilgan' : 'Ajralmoqda…'
    }

    const update = () => {
      let e, act
      if (manual >= 0) {
        e = manual
        act = hover >= 0 ? hover : -1
      } else {
        const r = sec.getBoundingClientRect()
        const p = cl(-r.top / (r.height - innerHeight))
        e = sm((p - 0.06) / 0.36)
        act = hover >= 0 ? hover : e > 0.95 ? Math.min(7, Math.floor(((p - 0.44) / 0.52) * 8)) : -1
      }
      render(e, act)
    }

    const viewBox = () => {
      const v = innerWidth <= 900 ? '30 140 560 700' : '0 120 900 720'
      if (svg.getAttribute('viewBox') !== v) svg.setAttribute('viewBox', v)
    }
    viewBox()

    const offs = []
    const bind = (el, i) => {
      const enter = () => { hover = i; update() }
      const leave = () => { hover = -1; update() }
      const click = () => { hover = hover === i ? -1 : i; update() }
      el.addEventListener('pointerenter', enter)
      el.addEventListener('pointerleave', leave)
      el.addEventListener('click', click)
      offs.push(() => {
        el.removeEventListener('pointerenter', enter)
        el.removeEventListener('pointerleave', leave)
        el.removeEventListener('click', click)
      })
    }
    lays.forEach((g) => bind(g, +g.dataset.i))
    lyEls.forEach((l, i) => bind(l, i))

    if (RM) {
      const btn = btnRef.current
      btn.hidden = false
      btn.textContent = "Yig'ish"
      const click = () => {
        manual = manual > 0 ? 0 : 1
        btn.textContent = manual ? "Yig'ish" : 'Ajratish'
        update()
      }
      btn.addEventListener('click', click)
      offs.push(() => btn.removeEventListener('click', click))
    }

    addEventListener('resize', viewBox)
    update()
    const stop = RM ? () => {} : onFrame(update)
    return () => {
      stop()
      removeEventListener('resize', viewBox)
      offs.forEach((f) => f())
    }
  }, [])

  return (
    <section className="anat" id="qatlamlar" ref={secRef}>
      <div className="stick">
        <div className="wrap agrid2">
          <div className="txt">
            <div className="kick">Poyabzal anatomiyasi</div>
            <h2>Qatlam-<em>baqatlam</em></h2>
            <p className="lead">Bitta tufli sakkiz qatlamdan yig'iladi. Pastga aylantiring — tufli qismlarga ajraladi. Qatlam ustiga kursorni olib boring — u jonlanadi.</p>
            <ul className="lys" ref={listRef}>
              {LAYERS.map(([name, color, desc], i) => (
                <li key={name} className="ly">
                  <b><i style={{ background: color }} />{name}</b>
                  <p>{desc}</p>
                </li>
              ))}
            </ul>
            <div className="astate">
              <span ref={txtRef}>Yig'ilgan</span>
              <span className="tr"><i ref={barRef} /></span>
              <button ref={btnRef} hidden>Ajratish</button>
            </div>
          </div>
          <div>
        <svg id="shoe" ref={svgRef} viewBox="0 120 900 720" role="img" aria-label="Poyabzalning qatlam-baqatlam tuzilishi">
          <defs>
            <linearGradient id="gUp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a7693a"/><stop offset=".55" stopColor="#7a4526"/><stop offset="1" stopColor="#4e2b17"/></linearGradient>
            <linearGradient id="gShine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".25" stopColor="#fff" stopOpacity=".18"/><stop offset=".4" stopColor="#fff" stopOpacity="0"/></linearGradient>
            <linearGradient id="gLin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8d6b6"/><stop offset="1" stopColor="#bfa47c"/></linearGradient>
            <linearGradient id="gIns" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8b98d"/><stop offset="1" stopColor="#a9875c"/></linearGradient>
            <linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3e8ec"/><stop offset=".5" stopColor="#9aa3ab"/><stop offset="1" stopColor="#5f676e"/></linearGradient>
            <linearGradient id="gSole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3022"/><stop offset="1" stopColor="#1c120c"/></linearGradient>
            <pattern id="pCork" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#b68c5a"/><circle cx="2" cy="3" r="1.2" fill="#8a6338"/><circle cx="6.5" cy="7" r=".9" fill="#d2ad7c"/><circle cx="7" cy="2" r=".7" fill="#7a5530"/></pattern>
            <pattern id="pPerf" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="url(#gLin)"/><circle cx="6" cy="6" r="1.1" fill="#a98d66"/></pattern>
            <clipPath id="cUp"><path d="M52 262 C46 238 60 214 104 204 C150 194 200 190 240 182 C270 176 296 160 318 140 L330 128 C352 120 380 116 410 114 L470 110 C505 108 530 112 545 124 C556 140 558 170 558 200 L560 262 Z"/></clipPath>
            <radialGradient id="gShadow"><stop offset="0" stopColor="#000" stopOpacity=".6"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
          </defs>
          <ellipse id="shoeShadow" cx="300" cy="562" rx="290" ry="22" fill="url(#gShadow)"/>
          <g className="lay" data-i="7" data-off="185"><g className="li">
            <path d="M448 298 L560 296 L562 334 L452 336 Z" fill="#5a3820"/>
            <path d="M450 306 L561 304 M451 314 L561 312 M451 322 L562 320" stroke="#3a2214" strokeWidth="1.4"/>
            <path d="M452 328 L562 326 L562 334 L452 336 Z" fill="#1a1110"/>
          </g></g>
          <g className="lay" data-i="6" data-off="125"><g className="li">
            <path d="M44 286 L558 282 L560 298 L46 304 C32 304 30 290 44 286 Z" fill="url(#gSole)"/>
            <path d="M46 289 L556 285" stroke="#7a5236" strokeWidth="1" className="st" strokeDasharray="3 4"/>
          </g></g>
          <g className="lay" data-i="5" data-off="80"><g className="li">
            <path d="M300 287 C340 284 400 283 440 285 L440 290 C400 288 340 289 300 292 Z" fill="url(#gSteel)" stroke="#4d555c" strokeWidth=".8"/>
          </g></g>
          <g className="lay" data-i="4" data-off="40"><g className="li">
            <path d="M70 280 L540 276 L540 286 L70 290 Z" fill="url(#pCork)"/>
          </g></g>
          <g className="lay" data-i="3" data-off="0"><g className="li">
            <path d="M44 272 L556 268 L556 276 L44 280 Z" fill="#3b2416"/>
            <path d="M50 276 L552 272" stroke="#e7d3b2" strokeWidth="1.3" className="st" strokeDasharray="3 5"/>
          </g></g>
          <g className="lay" data-i="2" data-off="-40"><g className="li">
            <path d="M60 256 C44 256 42 272 60 272 L548 268 C564 268 564 256 548 256 Z" fill="url(#gIns)"/>
            <path d="M70 259 L540 259" stroke="#f0dcb8" strokeWidth="1" opacity=".6"/>
          </g></g>
          <g className="lay" data-i="1" data-off="-150"><g className="li">
            <path d="M74 258 C70 240 84 222 120 214 C160 206 205 200 244 192 C274 186 300 170 322 150 L334 138 C356 130 384 126 412 124 L470 120 C500 118 524 122 536 132 C545 146 547 172 547 200 L548 258 Z" fill="url(#pPerf)" stroke="#a88d68" strokeWidth="1"/>
          </g></g>
          <g className="lay" data-i="0" data-off="-260"><g className="li">
            <path d="M52 262 C46 238 60 214 104 204 C150 194 200 190 240 182 C270 176 296 160 318 140 L330 128 C352 120 380 116 410 114 L470 110 C505 108 530 112 545 124 C556 140 558 170 558 200 L560 262 Z" fill="url(#gUp)" stroke="#3b1f10" strokeWidth="1.2"/>
            <path d="M52 262 C46 238 60 214 104 204 C150 194 200 190 240 182 C270 176 296 160 318 140 L330 128 C352 120 380 116 410 114 L470 110 C505 108 530 112 545 124 C556 140 558 170 558 200 L560 262 Z" fill="url(#gShine)"/>
            <path d="M150 196 C138 220 148 246 162 262" stroke="#3b1f10" strokeWidth="1.4" fill="none"/>
            <path d="M159 195 C147 220 157 246 171 262" stroke="#e2c49a" strokeWidth="1" className="st" strokeDasharray="3 4" fill="none"/>
            <path d="M300 154 C322 196 368 224 430 232 C480 238 522 234 557 226" stroke="#3b1f10" strokeWidth="1.3" fill="none"/>
            <path d="M556 150 C522 162 506 204 512 262" stroke="#3b1f10" strokeWidth="1.3" fill="none"/>
            <path d="M60 254 L556 254" stroke="#e2c49a" strokeWidth="1" className="st" strokeDasharray="3 4"/>
            <g fill="#1e120a" stroke="#c9a77a" strokeWidth="1"><circle cx="330" cy="137" r="3.6"/><circle cx="346" cy="132" r="3.6"/><circle cx="362" cy="128" r="3.6"/><circle cx="378" cy="125" r="3.6"/><circle cx="394" cy="122" r="3.6"/></g>
            <path d="M330 137 L346 128 M346 132 L362 124 M362 128 L378 121 M378 125 L394 118 M330 131 L394 116" stroke="#efe6d6" strokeWidth="2" strokeLinecap="round"/>
          
            <g clipPath="url(#cUp)"><rect className="sweep" x="-140" y="90" width="70" height="200" fill="#fff" transform="skewX(-18)"/></g>
          </g></g>
          <g className="lt" data-i="0"><line x1="566" y1="226" x2="604" y2="226"/><circle cx="566" cy="226" r="4"/><text x="616" y="230">Ustki charm</text><text className="sm" x="617" y="250">Italyan buzoq charmi, 1,4 mm, qo'l…</text></g>
          <g className="lt" data-i="1"><line x1="555" y1="341" x2="604" y2="341"/><circle cx="555" cy="341" r="4"/><text x="616" y="345">Astar</text><text className="sm" x="617" y="365">Nafas oluvchi echki charmi, terni …</text></g>
          <g className="lt" data-i="2"><line x1="564" y1="524" x2="604" y2="524"/><circle cx="564" cy="524" r="4"/><text x="616" y="528">Ichki taglik</text><text className="sm" x="617" y="548">Qalin charm — vaqt o'tib oyoq shak…</text></g>
          <g className="lt" data-i="3"><line x1="564" y1="574" x2="604" y2="574"/><circle cx="564" cy="574" r="4"/><text x="616" y="578">Velt</text><text className="sm" x="617" y="598">Goodyear velt: ustki qism va tagch…</text></g>
          <g className="lt" data-i="4"><line x1="548" y1="623" x2="604" y2="623"/><circle cx="548" cy="623" r="4"/><text x="616" y="627">Probka to'ldirgich</text><text className="sm" x="617" y="647">Tabiiy probka — har qadamda yumsho…</text></g>
          <g className="lt" data-i="5"><line x1="448" y1="668" x2="604" y2="668"/><circle cx="448" cy="668" r="4"/><text x="616" y="672">Po'lat shank</text><text className="sm" x="617" y="692">Oyoq gumbazini ushlab turuvchi po'…</text></g>
          <g className="lt" data-i="6"><line x1="567" y1="718" x2="604" y2="718"/><circle cx="567" cy="718" r="4"/><text x="616" y="722">Tashqi taglik</text><text className="sm" x="617" y="742">Oshlangan charm tagcharm, qayta al…</text></g>
          <g className="lt" data-i="7"><line x1="569" y1="801" x2="604" y2="801"/><circle cx="569" cy="801" r="4"/><text x="616" y="805">Poshna</text><text className="sm" x="617" y="825">Qatlamli charm poshna va rezina to…</text></g>
        </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
