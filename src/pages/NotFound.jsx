import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container container--narrow center">
        <p className="eyebrow">404</p>
        <h1>Halaman tidak ditemukan</h1>
        <p className="muted">Alamat yang Anda buka tidak tersedia atau programnya sudah tidak ada.</p>
        <Link to="/" className="btn btn--primary">Kembali ke beranda</Link>
      </div>
    </section>
  )
}
