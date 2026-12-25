import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { Intro } from '../../features/intro/Intro'
import { useIntro } from '../../features/intro/useIntro'
import { Motif } from '../ocean/Motif'

const links = [
  { to: '/archive', label: 'Archive' },
  { to: '/deep', label: 'The Deep' },
  { to: '/vault', label: 'Vault' },
  { to: '/current', label: 'Current' },
]

export function Layout() {
  const { show, finish } = useIntro()

  if (show) return <Intro onDone={finish} />

  return (
    <>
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

      <main id="content" className="page pb-28 sm:pb-16">
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
