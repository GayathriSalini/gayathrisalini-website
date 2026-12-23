import { useEffect, useRef, useState } from 'react'
import { Demo } from './motion.jsx'
import scedexa from './assets/scedexa.png'
import fixly from './assets/fixly.svg'
import boundless from './assets/boundless.png'
import wits from './assets/wits.svg'
import iitm from './assets/iitm.svg'
import loqo from './assets/loqo.svg'

// Oldest first, so scrolling moves forward in time
const stops = [
  { year: '2024', name: 'IIT Madras', role: 'BS Data Science and Applications', colour: 'sage', logo: iitm,
    text: 'Started my degree: programming, data structures, databases, statistics, machine learning and AI.',
    prompt: 'Learn the foundations, then build with them.', steps: ['Python and Java', 'Data structures and databases', 'Machine learning'] },
  { year: '2025', name: 'Scedexa', role: 'Co-Founder & Software Developer', colour: 'peach', logo: scedexa,
    text: 'Building one platform to run and grow a business: bookings, customers, teams, payments, websites and vibe marketing.',
    prompt: 'How about vibe marketing now?', steps: ['Manage the whole business', 'Get found online', 'Turn attention into bookings'] },
  { year: '2026', name: 'Loqo AI', role: 'Full-Stack Developer Intern', colour: 'lavender', logo: loqo,
    text: 'Worked on frontend and backend: user interfaces, application features and API integration.',
    prompt: 'Ship features across the stack.', steps: ['User interfaces', 'Application features', 'API integration'] },
  { year: '2026', name: 'Fixly', role: 'Founder & Software Developer', colour: 'lavender', logo: fixly,
    text: 'A service management app for businesses and technicians on web, Android and iOS.',
    prompt: 'One app for tenants, technicians and managers.', steps: ['Backend APIs', 'Task automation', 'Web, Android and iOS'] },
  { year: '2026', name: 'Boundless', role: 'Core Technical Member', colour: 'peach', logo: boundless,
    text: 'The IITM BS travel society. Website maintenance and new features.',
    prompt: 'Keep the travel society website running.', steps: ['Maintenance', 'New features', 'Continuous improvements'] },
  { year: '2026', name: 'WITS', role: 'Core Technical Member', colour: 'sage', logo: wits,
    text: 'Women in Technology Society, IIT Madras. Maintaining and improving the society website.',
    prompt: 'Keep the society website growing.', steps: ['New features', 'Better functionality', 'Technical updates'] },
]

const Mark = ({ stop }) => <img src={stop.logo} alt="" />

export default function Journey() {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const box = track.current.getBoundingClientRect()
      const room = box.height - track.current.firstElementChild.offsetHeight
      if (room <= 0) return
      const progress = Math.min(Math.max((68 - box.top) / room, 0), 0.999)
      setActive(Math.floor(progress * stops.length))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (i) => {
    const box = track.current.getBoundingClientRect()
    const room = box.height - track.current.firstElementChild.offsetHeight
    window.scrollTo({ top: window.scrollY + box.top - 68 + (room * (i + 0.5)) / stops.length })
  }

  const stop = stops[active]
  return (
    <section className="journey" id="experience" ref={track} style={{ '--n': stops.length }}>
      <div className="pin">
        <div className="wrap">
          <h2>My journey</h2>
          <div className="scene">
            <ol className="rail">
              {stops.map((s, i) => (
                <li key={s.name} className={i === active ? 'on' : ''}>
                  <button onClick={() => go(i)} aria-label={`${s.year}, ${s.name}`} aria-current={i === active}>{s.year}</button>
                </li>
              ))}
            </ol>
            <div className="story" key={stop.name}>
              <span className="chip">{stop.name}</span>
              <h3>{stop.role}</h3>
              <p>{stop.text}</p>
            </div>
            <div className="show" key={`${stop.name}-card`} style={{ '--c': `var(--${stop.colour})` }}>
              <Demo prompt={stop.prompt} steps={stop.steps} />
            </div>
          </div>
          <div className="dock">
            {stops.map((s, i) => (
              <button key={s.name} className={i === active ? 'on' : ''} onClick={() => go(i)} title={s.name} aria-label={s.name}>
                <Mark stop={s} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* phones: every stop, one after another */}
      <div className="wrap list">
        <h2>My journey</h2>
        <ol>
          {stops.map((s) => (
            <li key={s.name}>
              <span><Mark stop={s} />{s.year} · {s.name}</span>
              <h3>{s.role}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
