import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import { features, programs, steps } from '../data/programs.js'

function PaperPlane({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true">
      <path d="M4 44 116 4 84 96 56 64z" fill="#FAD69F" />
      <path d="M56 64 116 4 44 52z" fill="#F0B088" />
      <path d="M56 64 62 92 76 76z" fill="#E59A6A" />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__ring" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="badge">
              <b>TA 2026/2027</b> Pendaftaran Semester 2 dan persiapan Seleksi PTN 2027
            </span>
            <h1 className="hero__title">
              Belajar terarah, <span className="hl">prestasi</span> tertinggi.
            </h1>
            <p className="hero__lead">
              Bimbel Nurul Fikri membimbing siswa SD, SMP, SMA, hingga gap year sejak 1985, dengan pengalaman lebih dari 40 tahun.
            </p>
            <div className="hero__actions">
              <Link to="/daftar" className="btn btn--primary btn--lg">
                Daftar Sekarang <Icon name="arrow" size={20} />
              </Link>
              <Link to="/program" className="btn btn--white btn--lg">
                Lihat Program
              </Link>
            </div>
          </div>

          <div className="hero__art" aria-hidden="true">
            <div className="blob" />
            <PaperPlane className="plane" />
            <div className="art-card art-card--a">
              <span className="art-card__num">1985</span>
              <span className="art-card__label">Mulai membimbing</span>
            </div>
            <div className="art-card art-card--b">
              <span className="art-card__num">40+</span>
              <span className="art-card__label">Tahun pengalaman</span>
            </div>
            <svg className="cap" viewBox="0 0 200 160">
              <path d="M100 14 8 56l92 42 92-42z" fill="#fff" />
              <path d="M44 80v34c0 14 25 28 56 28s56-14 56-28V80l-56 26z" fill="#FFFFFFCC" />
              <path d="M186 60v52" stroke="#FAD69F" strokeWidth="6" strokeLinecap="round" />
              <circle cx="186" cy="118" r="8" fill="#F0B088" />
            </svg>
          </div>
        </div>
      </section>

      <section className="section" id="keunggulan">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Mengapa Bimbel NF</p>
            <h2 className="section__title">Partner belajar yang menemani di setiap tahap</h2>
          </header>
          <div className="grid grid--3">
            {features.map((f) => (
              <article className="card feature" key={f.title}>
                <span className="feature__icon">
                  <Icon name={f.icon} size={26} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <header className="section__head section__head--row">
            <div>
              <p className="eyebrow">Program</p>
              <h2 className="section__title">Pilih program sesuai jenjangmu</h2>
            </div>
            <Link to="/program" className="btn btn--ghost">
              Semua program <Icon name="arrow" size={18} />
            </Link>
          </header>
          <div className="grid grid--3">
            {programs.slice(0, 3).map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Alur pendaftaran</p>
            <h2 className="section__title">Tiga langkah untuk mulai belajar</h2>
          </header>
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="step__num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container">
        <div className="cta-band">
          <div>
            <h2>Siap meraih prestasi tertinggimu?</h2>
            <p>Daftar sekarang dan tim kami akan menghubungimu untuk menentukan jadwal dan cabang.</p>
          </div>
          <Link to="/daftar" className="btn btn--white btn--lg">
            Daftar Sekarang <Icon name="arrow" size={20} />
          </Link>
        </div>
      </section>
    </>
  )
}
