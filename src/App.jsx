import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa6'
import { Hero, Demo, useReveal } from './motion.jsx'
import Journey from './Journey.jsx'
import scedexaLogo from './assets/scedexa.png'
import fixlyLogo from './assets/fixly.svg'
import { email, github, linkedin, filters, projects, skills, education } from './data.js'

const Out = ({ href, className, children }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
)

const Timeline = ({ items }) => (
  <ol className="timeline">
    {items.map(([when, title, place, detail]) => (
      <li key={title + place}>
        <span className="when">{when}</span>
        <div><h3>{title}</h3><p className="place">{place}</p>{detail && <p>{detail}</p>}</div>
      </li>
    ))}
  </ol>
)

// the name each filter has in a shared link, e.g. ?type=ai-ml
const slugs = { 'Full-stack': 'full-stack', 'AI and ML': 'ai-ml', Web: 'web' }
const fromLink = () => {
  const type = new URLSearchParams(window.location.search).get('type')
  return Object.keys(slugs).find((name) => slugs[name] === type) || 'All'
}

function Projects() {
  const [filter, setFilter] = useState(fromLink)
  const row = useRef(null)

  // a shared link opens straight at the projects of that type
  useEffect(() => {
    if (fromLink() !== 'All') row.current.scrollIntoView({ behavior: 'instant' })
  }, [])

  const choose = (name) => {
    const url = new URL(window.location.href)
    url.hash = ''
    if (slugs[name]) url.searchParams.set('type', slugs[name])
    else url.searchParams.delete('type')
    window.history.replaceState(null, '', url)
    setFilter(name)
    setAll(false)
  }
  const [all, setAll] = useState(false)
  const matches = projects.filter((p) => filter === 'All' || p[1] === filter)
  return (
    <>
      <div className="filters" ref={row} role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} aria-pressed={f === filter} onClick={() => choose(f)}>{f}</button>
        ))}
      </div>
      <div className="grid">
        {matches.slice(0, all ? matches.length : 6).map(([name, , colour, text, tech, live, code]) => (
          <article className="card" key={name}>
            <div className="art" style={{ '--c': `var(--${colour})` }}>{name}</div>
            <p>{text}</p>
            <p className="tech">{tech}</p>
            <div className="links">
              {live && <Out href={live}>Live ↗</Out>}
              {code && <Out href={code}>Code ↗</Out>}
            </div>
          </article>
        ))}
      </div>
      {matches.length > 6 && (
        <button className="btn more" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? 'Show less' : `See all ${matches.length} projects`}
        </button>
      )}
    </>
  )
}

export default function App() {
  useReveal()
  const [menu, setMenu] = useState(false)
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top">Gayathri Salini</a>
          <button className="burger" aria-expanded={menu} aria-controls="menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>
            <span /><span />
          </button>
          <nav id="menu" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <div className="only-phone">
              <a href={github} aria-label="GitHub"><FaGithub /></a>
              <a href={linkedin} aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href={`mailto:${email}`} aria-label="Email"><FaEnvelope /></a>
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        <Hero>
          <p>I build things, break things, learn new things, and rebuild them better.</p>
          <div className="actions">
            <a className="btn light" href="#projects">See my work</a>
            <Out className="btn" href={github}>GitHub</Out>
          </div>
        </Hero>

        <section className="wrap section">
          <div className="numbered">
            <article><b>01</b><h3>Full-stack and mobile</h3><p>Web and cross-platform applications, from database to interface.</p></article>
            <article><b>02</b><h3>AI and machine learning</h3><p>AI-powered features, agents and models, including generative AI.</p></article>
            <article><b>03</b><h3>Product and leadership</h3><p>Product development, business operations and events planned end to end.</p></article>
          </div>
        </section>

        <Journey />

        <section className="wrap section" id="projects">
          <h2>Projects</h2>
          <article className="feature">
            <div>
              <img className="logo" src={scedexaLogo} alt="Scedexa logo" />
              <h3>Scedexa</h3>
              <p className="tagline">Grow more. Manage less.</p>
              <p>Vibe coding is at its peak. How about vibe marketing now? That is the idea I am building Scedexa around: one platform to run a whole business and help it grow.</p>
              <ul>
                <li><strong>Run it all:</strong> appointments, customers, teams, inventory, payments and multiple locations</li>
                <li><strong>For clinics:</strong> patient records, case notes and documents in one dashboard</li>
                <li><strong>Get found:</strong> a website with built-in booking, plus Google Business Profile, Maps and reviews</li>
                <li><strong>Market it:</strong> vibe marketing that turns attention into bookings</li>
              </ul>
              <div className="actions">
                <Out className="btn light" href="https://scedexa.com">Explore Scedexa ↗</Out>
              </div>
            </div>
            <Demo
              prompt="My clinic has empty slots this week. Help me fill them."
              steps={['Plan the campaign', 'Bring people to your booking page', 'Keep appointments and records together']}
            />
          </article>

          <article className="feature flip">
            <div>
              <img className="logo" src={fixlyLogo} alt="Fixly logo" />
              <h3>Fixly</h3>
              <p className="tagline">Report. Assign. Fix.</p>
              <p>A maintenance and property management app for iOS, Android and web, with tenant, technician and manager roles.</p>
              <ul>
                <li>Built with Expo and React Native</li>
                <li>Ticket lifecycle with photos, GPS pinning, scheduling and notifications</li>
                <li>JWT, role checks on every route, Joi, Helmet and rate limiting</li>
              </ul>
              <div className="actions">
                <Out className="btn light" href="https://fixlyy.vercel.app">Explore Fixly ↗</Out>
              </div>
            </div>
            <Demo
              prompt="The kitchen tap is leaking. Raise a ticket with a photo and location."
              steps={['Ticket created', 'Technician scheduled', 'Manager report updated']}
            />
          </article>
          <Projects />
        </section>

        <section className="wrap section" id="skills">
          <h2>Skills</h2>
          <div className="columns">
            {skills.map(([title, items]) => (
              <div key={title}><h3>{title}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            ))}
          </div>
        </section>

        <section className="wrap section" id="education">
          <h2>Education</h2>
          <Timeline items={education} />
        </section>

        <section className="wrap section cta">
          <h2>Let’s build something</h2>
          <div className="actions">
            <a className="btn light" href={`mailto:${email}`}>Email me</a>
            <Out className="btn" href={linkedin}>LinkedIn</Out>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <div className="foot-phone">
          <p>Gayathri Salini</p>
          <div>
            <a href={github} aria-label="GitHub"><FaGithub /></a>
            <a href={linkedin} aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href={`mailto:${email}`} aria-label="Email"><FaEnvelope /></a>
          </div>
          <a className="top" href="#top">Back to top ↑</a>
        </div>
        <span>© 2026 Gayathri Salini · Kerala, India</span>
        <span><a href={github}>GitHub</a> <a href={linkedin}>LinkedIn</a> <a href={`mailto:${email}`}>Email</a></span>
      </footer>
    </>
  )
}
