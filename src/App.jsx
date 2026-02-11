import { useEffect } from 'react'
import './App.css'
import logo from './assets/logo.png'

const SCHOOL_OF_ATHENS =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg/2560px-%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg'

const CREATION_OF_ADAM =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg/2560px-Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg'

const VOCAB = [
  ['Learn', 'Inquire'],
  ['Class', 'Forum'],
  ['Syllabus', 'Map'],
  ['Professor', 'Principal Investigator'],
  ['Homework', 'Work'],
  ['Exam', 'Defense'],
  ['Degree', 'Credential Stack'],
  ['Alumni', 'Fellows'],
  ['Campus', 'The Commons'],
]

const SLOGANS = [
  'Education, openly defended.',
  'Prove what you know. In public.',
  'If it can\u2019t be defended, it doesn\u2019t count.',
  'The signal is the work.',
]

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector('.nav')
      if (window.scrollY > 60) {
        nav.classList.add('scrolled')
      } else {
        nav.classList.remove('scrolled')
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-inner">
          <span className="nav-logo">
            <img src={logo} alt="OpenAcademy" className="nav-logo-img" />
          </span>
          <a href="#cta" className="nav-cta">
            Enter the Commons
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <img
          src={SCHOOL_OF_ATHENS}
          alt="The School of Athens by Raphael"
          className="hero-bg"
          loading="eager"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">The university, rebuilt for AI</p>
          <h1 className="hero-title">OpenAcademy</h1>
          <div className="hero-divider" />
          <p className="hero-subtitle">
            A new kind of education for an AI-native world.
          </p>
          <p className="hero-description">
            No lectures. No tuition-driven credentials. Just rigorous inquiry,
            public work, and credentials earned through open defense.
          </p>
        </div>
        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Manifesto */}
      <section className="manifesto">
        <div className="container">
          <p className="section-label fade-in">I</p>
          <h2 className="manifesto-heading fade-in">
            Not a university.
            <br />
            Not an online course platform.
          </h2>
          <p className="manifesto-text fade-in">
            OpenAcademy is a public, AI-native academy where learning is
            demonstrated through <em>work, debate, and contribution</em>. You
            don&rsquo;t attend classes. You produce ideas, analyses, systems, and
            arguments&mdash;and defend them.
          </p>
        </div>
      </section>

      {/* Statement */}
      <section className="statement">
        <div className="container">
          <blockquote className="statement-quote fade-in">
            Stop paying for prestige.
            <br />
            Earn it.
          </blockquote>
        </div>
      </section>

      {/* Pillars */}
      <section className="pillars">
        <div className="container">
          <p className="section-label fade-in">II &mdash; The Model</p>
          <div className="pillars-grid">
            <div className="pillar fade-in fade-in-delay-1">
              <span className="pillar-number">01</span>
              <h3 className="pillar-title">The Library</h3>
              <p className="pillar-metaphor">Infinite, living, indexed.</p>
              <p className="pillar-description">
                Not content&mdash;a knowledge graph you inhabit. Sources,
                reasoning, and revisions visible. Epistemic transparency as
                default. Knowledge as shared infrastructure, not a toll road.
              </p>
            </div>
            <div className="pillar fade-in fade-in-delay-2">
              <span className="pillar-number">02</span>
              <h3 className="pillar-title">The Forum</h3>
              <p className="pillar-metaphor">Disputation over lecture.</p>
              <p className="pillar-description">
                Claims are stress-tested, not memorized. Ideas meet adversarial
                review. Where thinking is the product and transmission is used
                pejoratively.
              </p>
            </div>
            <div className="pillar fade-in fade-in-delay-3">
              <span className="pillar-number">03</span>
              <h3 className="pillar-title">The Guild</h3>
              <p className="pillar-metaphor">Mastery through contribution.</p>
              <p className="pillar-description">
                Credentials earned by producing value. Your work is your
                application, your defense is your degree. Read by peers, judged
                by experts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vocabulary */}
      <section className="vocabulary">
        <div className="container">
          <p className="section-label fade-in">III &mdash; A New Language</p>
          <div className="vocab-grid fade-in">
            {VOCAB.map(([old, replacement], i) => (
              <div className="vocab-row" key={i}>
                <span className="vocab-old">{old}</span>
                <span className="vocab-arrow">&rarr;</span>
                <span className="vocab-new">{replacement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slogans */}
      <section className="slogans">
        <div className="container">
          <div className="slogans-list">
            {SLOGANS.map((slogan, i) => (
              <p className="slogan fade-in" key={i}>
                {slogan}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="cta">
        <img
          src={CREATION_OF_ADAM}
          alt="The Creation of Adam by Michelangelo"
          className="cta-bg"
          loading="lazy"
        />
        <div className="cta-overlay" />
        <div className="container">
          <h2 className="cta-heading fade-in">Don&rsquo;t Apply. Defend.</h2>
          <p className="cta-text fade-in">
            For intellectually serious minds ready to prove what they know. No
            gatekeeping. No filler. No hiding.
          </p>
          <div className="cta-form fade-in">
            <input
              type="email"
              placeholder="your@email.com"
              className="cta-input"
              aria-label="Email address"
            />
            <button className="cta-button">Join Waitlist</button>
          </div>
          <p className="cta-footnote fade-in">
            OpenAcademy is currently in development. Join to be among the first
            fellows.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-logo">
            <img src={logo} alt="OpenAcademy" className="footer-logo-img" />
          </span>
          <span className="footer-tagline">
            The Open Academy of Serious Minds
          </span>
          <span className="footer-copy">&copy; 2026</span>
        </div>
      </footer>
    </div>
  )
}

export default App
