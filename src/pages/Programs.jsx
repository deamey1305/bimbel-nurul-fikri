import { useMemo, useState } from 'react'
import ProgramCard from '../components/ProgramCard.jsx'
import { LEVELS, programs } from '../data/programs.js'

export default function Programs() {
  const [level, setLevel] = useState('Semua')
  const list = useMemo(() => (level === 'Semua' ? programs : programs.filter((p) => p.level === level)), [level])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Program Belajar</p>
          <h1>Program untuk setiap jenjang</h1>
          <p>Dari SD sampai gap year, pilih program yang paling sesuai dengan tujuan belajarmu.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Filter jenjang">
            {LEVELS.map((l) => (
              <button
                key={l}
                role="tab"
                aria-selected={level === l}
                className={`chip chip--button ${level === l ? 'is-active' : ''}`}
                onClick={() => setLevel(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <p className="muted" aria-live="polite">
            Menampilkan {list.length} program{level !== 'Semua' ? ` untuk jenjang ${level}` : ''}.
          </p>
          <div className="grid grid--3">
            {list.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
