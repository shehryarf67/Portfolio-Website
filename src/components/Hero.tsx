import { Reveal } from './Reveal'
import { TypingText } from './TypingText'

const taglines = [
  'Fullstack Engineer',
  'Web Dev Intern @ Muslim Hands UK',
  'BS CS Student @ FAST NUCES',
  'MERN Stack • Next.js • React Three Fiber',
  'CUDA • OpenMP • Python • C++',
  'Building full-stack, AI, and systems projects',
]

export function Hero() {
  return (
    <header className="hero">
      <Reveal>
        <span className="eyebrow eyebrow--type">
          <TypingText phrases={taglines} />
        </span>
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
