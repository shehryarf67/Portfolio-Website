import { useScrollSpy } from '../hooks/useScrollSpy'

type NavLink = { id: string; label: string; cta?: boolean }

const LINKS: NavLink[] = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact', cta: true },
]

const SECTION_IDS = LINKS.map((l) => l.id)

export function Nav() {
  const active = useScrollSpy(SECTION_IDS)

  return (
    <nav className="nav">
      <a href="#top" className="brand">
        SH<span>.</span>
      </a>
      <div className="nav-links">
        {LINKS.map((link) => {
          const className = [link.cta ? 'cta' : '', active === link.id ? 'active' : '']
            .filter(Boolean)
            .join(' ')
          return (
            <a key={link.id} href={`#${link.id}`} className={className || undefined}>
              {link.label}
            </a>
          )
        })}
      </div>
    </nav>
  )
}
