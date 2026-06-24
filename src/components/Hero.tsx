import { Reveal } from './Reveal'

export function Hero() {
  return (
    <header className="hero">
      <Reveal>
        <span className="eyebrow">Fullstack engineer</span>
      </Reveal>
      <Reveal as="h1" className="name">
        Shehryar
      </Reveal>
      <Reveal as="p" className="lede">
        I build web products end to end — real-time backends, clean APIs, and front-ends people
        actually enjoy using.
      </Reveal>
      <Reveal className="cta">
        <a href="#work" className="btn primary">
          View work <span className="arrow">→</span>
        </a>
        <a href="#contact" className="btn">
          Get in touch
        </a>
      </Reveal>
      <div className="scrollhint">
        <span>scroll</span>
        <span className="line" />
      </div>
    </header>
  )
}
