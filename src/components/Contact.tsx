import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal className="wrap">
        <span className="eyebrow" style={{ justifyContent: 'center' }}>
          Contact
        </span>
        <h2>Let's build something.</h2>
        <p className="sub">Open to fullstack roles, freelance work, and interesting collaborations.</p>
        <div className="links">
          <a href="mailto:shehryarf67@gmail.com" className="btn primary">
            shehryarf67@gmail.com <span className="arrow">→</span>
          </a>
          <a href="https://github.com/shehryarf67" className="btn" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shehryar-faisal-524b59309/"
            className="btn"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  )
}
