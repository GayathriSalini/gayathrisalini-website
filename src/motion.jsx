import { useEffect, useRef, useState } from 'react'
import { stack } from './data.js'

// Two true circles turning opposite ways, measured from the reference page.
// radius and sizes are fractions of the hero width
const rings = [
  { radius: 0.333, seconds: 58 }, // inner, clockwise
  { radius: 0.515, seconds: -52 }, // outer, anticlockwise
]
const INNER = 19
const STEP = 360 / 16 // same spacing as the reference
const sizes = [0.072, 0.079, 0.085, 0.079]

function useRings(list) {
  useEffect(() => {
    const items = [...list.current.children]
    const hero = list.current.parentElement
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const phone = window.matchMedia('(max-width: 860px)')
    const start = performance.now()
    let frame
    const draw = (now) => {
      const time = (now - start) / 1000
      // the rings open outwards when the page loads
      const open = 1 - Math.pow(1 - Math.min(time / 2.2, 1), 3)
      const width = hero.clientWidth
      items.forEach((item, i) => {
        if (still.matches) {
          item.removeAttribute('style')
          return
        }
        const outer = i >= INNER
        const { radius, seconds } = rings[outer ? 1 : 0]
        // 16 places round each circle. Extra logos wait their turn and join
        // at the bottom, which is below the screen, so the swap is never seen.
        const count = outer ? items.length - INNER : INNER
        const loop = count * STEP
        const travelled = (outer ? i - INNER : i) * STEP + (time / seconds) * 360
        const along = ((travelled % loop) + loop) % loop
        const angle = ((90 + along) * Math.PI) / 180
        // on a phone the circles follow the height, so they pass above and below the name
        const height = hero.clientHeight
        const base = phone.matches ? Math.max((outer ? 0.47 : 0.34) * height, outer ? 325 : 230) : radius * width
        const size = phone.matches ? sizes[i % sizes.length] * 700 : sizes[i % sizes.length] * width
        const r = base * (0.65 + 0.35 * open)
        item.style.setProperty('--s', `${size}px`)
        item.style.transform = `translate(${Math.cos(angle) * r}px, ${Math.sin(angle) * r}px) scale(${0.7 + 0.3 * open})`
        item.style.opacity = along < 360 ? open : 0
      })
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [list])
}

export function Hero({ children }) {
  const list = useRef(null)
  useRings(list)
  return (
    <section className="hero">
      <ul className="tiles" aria-label="Tech stack" ref={list}>
        {stack.map(([name, Icon, colour]) => (
          <li key={name}>
            <i><Icon color={colour} aria-hidden="true" /></i>
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <div className="hero-text">
        <h1 aria-label="Gayathri Salini">
          {['Gayathri ', 'Salini'].map((word, i) => (
            <span key={word} aria-hidden="true" style={{ animationDelay: `${i * 0.15}s` }}>{word}</span>
          ))}
        </h1>
        {children}
      </div>
    </section>
  )
}

// A prompt that types itself, then ticks off its steps
export function Demo({ prompt, steps }) {
  const ref = useRef(null)
  const [tick, setTick] = useState(0)
  const end = prompt.length + steps.length * 20

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setTick(end)
    setTick(0)
    let timer
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watch.disconnect()
      timer = setInterval(() => setTick((t) => {
        if (t >= end) clearInterval(timer)
        return Math.min(t + 1, end)
      }), 35)
    }, { threshold: 0.5 })
    watch.observe(ref.current)
    return () => { watch.disconnect(); clearInterval(timer) }
  }, [end])

  return (
    <div ref={ref}>
      <div className="stack">
        <div className="panel">
          <div className="ticket">
            <p>{prompt.slice(0, tick)}</p>
            <ul>
              {steps.map((step, i) => (
                <li key={step} className={tick >= prompt.length + (i + 1) * 20 ? 'on' : ''}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.section h2, .numbered article, .timeline li, .feature, .columns > div, .journey .list li, .cta, footer')
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.add('in')
      watch.unobserve(e.target)
    }), { threshold: 0.12 })
    items.forEach((el) => {
      el.classList.add('reveal')
      el.style.setProperty('--d', `${([...el.parentNode.children].indexOf(el) % 3) * 0.12}s`)
      watch.observe(el)
    })
    return () => watch.disconnect()
  }, [])
}
