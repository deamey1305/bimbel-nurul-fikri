import { Link } from 'react-router-dom'

// Wordmark buatan sendiri yang meniru KARAKTER logo resmi (huruf serif kapital biru tua + tagline kecil).
// Ganti dengan berkas logo resmi jika tersedia (lihat README).
export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Bimbel Nurul Fikri, ke beranda">
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="9" r="5" fill="currentColor" />
        <path d="M6 36V24c0-4 5-7 14-7s14 3 14 7v12z" fill="currentColor" />
        <path d="M20 22v14M12 26h4M24 26h4M12 31h4M24 31h4" stroke="var(--logo-bg)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="logo__text">
        <span className="logo__small">Bimbingan dan Konsultasi Belajar</span>
        <span className="logo__name">Nurul Fikri</span>
        <span className="logo__tag">Kita Maju Bersama Allah Menuju Masa Depan Cemerlang</span>
      </span>
    </Link>
  )
}
