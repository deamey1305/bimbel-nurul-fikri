import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { programs } from '../data/programs.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__about">
            Konsep ulang situs Bimbel Nurul Fikri untuk keperluan tes seleksi frontend. Bukan situs resmi.
          </p>
        </div>
        <div>
          <h2 className="footer__title">Program</h2>
          <ul className="footer__list">
            {programs.map((p) => (
              <li key={p.id}>
                <Link to={`/program/${p.id}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer__title">Halaman</h2>
          <ul className="footer__list">
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/program">Semua program</Link></li>
            <li><Link to="/daftar">Pendaftaran</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer__title">Kontak</h2>
          <ul className="footer__list footer__contact">
            <li><Icon name="phone" size={18} /> 021-78844449</li>
            <li><Icon name="calendar" size={18} /> Melayani sejak 1985</li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">© 2026 Latihan seleksi frontend. Merek dan nama Nurul Fikri milik pemiliknya.</div>
      </div>
    </footer>
  )
}
