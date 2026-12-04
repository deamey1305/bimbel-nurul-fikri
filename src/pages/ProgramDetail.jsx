import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { getProgram, programs } from '../data/programs.js'
import NotFound from './NotFound.jsx'

export default function ProgramDetail() {
  const { id } = useParams()
  const program = getProgram(id)
  if (!program) return <NotFound />

  const others = programs.filter((p) => p.id !== program.id).slice(0, 3)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link to="/program" className="back-link">← Semua program</Link>
          <p className="eyebrow eyebrow--light">{program.level} · {program.grades}</p>
          <h1>{program.name}</h1>
          <p>{program.tagline}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container detail">
          <div className="detail__main">
            <h2>Tentang program</h2>
            <p>{program.description}</p>

            <h2>Mata pelajaran</h2>
            <div className="chips">
              {program.subjects.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>

            <h2>Yang kamu dapatkan</h2>
            <ul className="checklist">
              {program.highlights.map((h) => (
                <li key={h}><Icon name="check" size={18} /> {h}</li>
              ))}
            </ul>
          </div>

          <aside className="card detail__aside">
            <h2>Ringkasan</h2>
            <dl className="facts">
              <div><dt>Jenjang</dt><dd>{program.grades}</dd></div>
              <div><dt>Jadwal</dt><dd>{program.schedule}</dd></div>
              <div><dt>Tahun ajaran</dt><dd>2026/2027</dd></div>
            </dl>
            <Link to={`/daftar?program=${program.id}`} className="btn btn--primary btn--block btn--lg">
              Daftar program ini <Icon name="arrow" size={20} />
            </Link>
            <p className="muted small">Jadwal dan biaya akan dikonfirmasi oleh tim Nurul Fikri.</p>
          </aside>
        </div>
      </section>

      <section className="section section--tint section--tight">
        <div className="container">
          <h2 className="section__title section__title--sm">Program lainnya</h2>
          <div className="grid grid--3">
            {others.map((p) => (
              <Link key={p.id} to={`/program/${p.id}`} className="card mini-card">
                <span className="chip chip--solid">{p.level}</span>
                <strong>{p.name}</strong>
                <span className="muted small">{p.grades}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
