import { stack } from '../data/stack'
import { Reveal } from './Reveal'

export function Stack() {
  return (
    <section className="stack" id="stack">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Toolkit</span>
          <h2>What I work with</h2>
        </Reveal>
        <Reveal variant="stagger" className="stack-grid">
          {stack.map((group) => (
            <div className="stack-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
