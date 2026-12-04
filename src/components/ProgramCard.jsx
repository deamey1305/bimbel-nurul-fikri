import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function ProgramCard({ program }) {
  return (
    <article className={`card program-card program-card--${program.accent}`}>
      <div className="program-card__top">
        <span className="chip chip--solid">{program.level}</span>
        <span className="program-card__grades">{program.grades}</span>
      </div>
      <h3 className="program-card__name">{program.name}</h3>
      <p className="program-card__tagline">{program.tagline}</p>
      <ul className="checklist">
        {program.highlights.map((h) => (
          <li key={h}>
            <Icon name="check" size={18} /> {h}
          </li>
        ))}
      </ul>
      <div className="program-card__actions">
        <Link className="btn btn--ghost" to={`/program/${program.id}`}>
          Lihat detail
        </Link>
        <Link className="btn btn--primary" to={`/daftar?program=${program.id}`}>
          Daftar
        </Link>
      </div>
    </article>
  )
}
