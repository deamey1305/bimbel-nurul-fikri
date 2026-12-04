import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/program', label: 'Program' },
  { to: '/daftar', label: 'Pendaftaran' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Navigasi utama">
        <Logo />
        <ul className={`nav__links ${open ? 'is-open' : ''}`} id="menu-utama">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="nav__cta-mobile">
            <Link to="/daftar" className="btn btn--primary btn--block">
              Daftar Sekarang <Icon name="arrow" size={18} />
            </Link>
          </li>
        </ul>
        <Link to="/daftar" className="btn btn--primary nav__cta">
          Daftar Sekarang <Icon name="arrow" size={18} />
        </Link>
        <button
          className="nav__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-utama"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </nav>
    </header>
  )
}
