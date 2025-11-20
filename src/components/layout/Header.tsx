import { Button } from '@/components/common/Button'

const navLinks = [
  { href: '#mission', label: 'Mission' },
  { href: '#pathway', label: 'Pathway' },
  { href: '#activities', label: 'Activities' },
  { href: '#partners', label: 'Partners' },
]

export function Header() {
  return (
    <header className="site-header">
      <div className="page-width">
        <div className="logo-lockup">
          <span>IE Karting Club</span>
          <span>Driver Development Program</span>
        </div>
        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <Button
            href="mailto:iekarting@ie.edu?subject=IE%20Karting%20-%20Join%20the%20Program"
            variant="secondary"
          >
            Contact us
          </Button>
        </nav>
      </div>
    </header>
  )
}

