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
          <a href="mailto:hello@shehryar.dev" className="btn primary">
            hello@shehryar.dev <span className="arrow">→</span>
          </a>
          <a href="#" className="btn">
            GitHub
          </a>
          <a href="#" className="btn">
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  )
}
