import { Reveal } from './Reveal'

export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <Reveal>
            <span className="eyebrow">About</span>
          </Reveal>
          <Reveal>
            <p>
              I'm a fullstack developer who likes owning a product from the database to the last
              pixel — real-time systems, authentication, APIs, and the interactive front-ends that
              sit on top of them.
            </p>
            <p className="dim">
              I learn by shipping. Most of what I know came from building real things, breaking
              them, and fixing them — not from tutorials alone. I care about code that's clean
              enough to come back to and interfaces that feel considered.
            </p>
            <span className="now">
              <span className="dot" />
              Currently building a real-time collaborative canvas
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
