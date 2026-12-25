import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Intro } from '../../features/intro/Intro'
import { useIntro } from '../../features/intro/useIntro'
import { Ambient, type Scene } from '../ocean/Ambient'
import { Motif } from '../ocean/Motif'

const links = [
  { to: '/archive', label: 'Archive' },
  { to: '/deep', label: 'The Deep' },
  { to: '/vault', label: 'Vault' },
  { to: '/current', label: 'Current' },
]

const scenes: Record<string, Scene> = {
  '/': 'home',
  '/archive': 'archive',
  '/deep': 'deep',
  '/vault': 'vault',
  '/current': 'current',
}

export function Layout() {
  const { show, finish } = useIntro()
  const { pathname } = useLocation()

  if (show) return <Intro onDone={finish} />

  return (
    <>
      <Ambient key={pathname} scene={scenes[pathname.replace(/(.)\/+$/, '$1')] ?? 'lost'} />
      <a href="#content" className="skip-link">Skip to content</a>

      <header className="page flex items-center pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <Link to="/" className="flex items-center gap-2 font-display text-lg">
          <Motif name="shell" className="size-7 text-shell" />
          SEASHELL.EXE
        </Link>
      </header>

      <nav aria-label="Main" className="site-nav">
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} className="nav-link">{label}</NavLink>
        ))}
      </nav>

      <main id="content" tabIndex={-1} className="page">
        <div key={pathname} className="view">
          <Outlet />
        </div>
      </main>
      <footer className="page footer">
        <p className="font-display text-lg">SEASHELL.EXE</p>
        <p>Department of Zoology · A New Wave Begins.</p>
      </footer>
      <ScrollRestoration />
    </>
  )
}
