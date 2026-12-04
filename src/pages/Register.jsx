import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { branches, getProgram, programs, steps } from '../data/programs.js'

const phoneRe = /^(\+62|62|0)8[1-9][0-9]{6,11}$/
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v) {
  const e = {}
  if (v.studentName.trim().length < 3) e.studentName = 'Nama siswa minimal 3 karakter.'
  if (v.guardianName.trim().length < 3) e.guardianName = 'Nama orang tua/wali minimal 3 karakter.'
  if (!emailRe.test(v.email)) e.email = 'Format email belum benar, contoh: nama@email.com.'
  if (!phoneRe.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'Nomor WhatsApp tidak valid, contoh: 081234567890.'
  if (!v.programId) e.programId = 'Pilih program terlebih dahulu.'
  if (!v.branch || v.branch === branches[0]) e.branch = 'Pilih cabang terdekat.'
  if (!v.agree) e.agree = 'Centang persetujuan untuk melanjutkan.'
  return e
}

function Field({ id, label, error, children, hint }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <span className="field__hint">{hint}</span>}
      {error && (
        <span className="field__error" id={`${id}-err`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export default function Register() {
  const [params] = useSearchParams()
  const preset = getProgram(params.get('program'))?.id || ''

  const [values, setValues] = useState({
    studentName: '',
    guardianName: '',
    email: '',
    phone: '',
    programId: preset,
    branch: branches[0],
    agree: false,
  })
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const errors = useMemo(() => validate(values), [values])
  const show = (k) => (touched[k] ? errors[k] : undefined)

  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setValues((v) => ({ ...v, [k]: value }))
  }
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  const onSubmit = (e) => {
    e.preventDefault()
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])))
    if (Object.keys(errors).length) {
      const first = Object.keys(errors)[0]
      document.getElementById(first)?.focus()
      return
    }
    // Tidak ada backend: data hanya ditampilkan kembali sebagai ringkasan.
    setSubmitted({ ...values, ref: `NF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}` })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    const p = getProgram(submitted.programId)
    return (
      <section className="section">
        <div className="container container--narrow">
          <div className="card success" role="status">
            <span className="success__icon"><Icon name="check" size={32} /></span>
            <h1>Pendaftaran terkirim</h1>
            <p>Terima kasih, {submitted.guardianName}. Tim Nurul Fikri akan menghubungi Anda lewat WhatsApp untuk konfirmasi jadwal.</p>
            <dl className="facts facts--box">
              <div><dt>Nomor referensi</dt><dd>{submitted.ref}</dd></div>
              <div><dt>Nama siswa</dt><dd>{submitted.studentName}</dd></div>
              <div><dt>Program</dt><dd>{p?.name}</dd></div>
              <div><dt>Cabang</dt><dd>{submitted.branch}</dd></div>
              <div><dt>WhatsApp</dt><dd>{submitted.phone}</dd></div>
            </dl>
            <p className="muted small">Ini hanya demonstrasi: tidak ada data yang dikirim ke server.</p>
            <div className="success__actions">
              <Link to="/" className="btn btn--primary">Kembali ke beranda</Link>
              <button className="btn btn--ghost" onClick={() => setSubmitted(null)}>Isi formulir lagi</button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Pendaftaran</p>
          <h1>Daftar Bimbel Nurul Fikri</h1>
          <p>Isi data berikut, lalu tim kami akan menghubungi Anda.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container register">
          <form className="card form" onSubmit={onSubmit} noValidate>
            <h2>Data pendaftar</h2>
            <div className="form__row">
              <Field id="studentName" label="Nama siswa" error={show('studentName')}>
                <input id="studentName" value={values.studentName} onChange={set('studentName')} onBlur={blur('studentName')}
                  autoComplete="name" aria-invalid={!!show('studentName')} aria-describedby="studentName-err" />
              </Field>
              <Field id="guardianName" label="Nama orang tua/wali" error={show('guardianName')}>
                <input id="guardianName" value={values.guardianName} onChange={set('guardianName')} onBlur={blur('guardianName')}
                  aria-invalid={!!show('guardianName')} aria-describedby="guardianName-err" />
              </Field>
            </div>
            <div className="form__row">
              <Field id="email" label="Email aktif" error={show('email')}>
                <input id="email" type="email" value={values.email} onChange={set('email')} onBlur={blur('email')}
                  autoComplete="email" aria-invalid={!!show('email')} aria-describedby="email-err" />
              </Field>
              <Field id="phone" label="Nomor WhatsApp" error={show('phone')} hint="Contoh: 081234567890">
                <input id="phone" type="tel" inputMode="tel" value={values.phone} onChange={set('phone')} onBlur={blur('phone')}
                  autoComplete="tel" aria-invalid={!!show('phone')} aria-describedby="phone-err" />
              </Field>
            </div>
            <div className="form__row">
              <Field id="programId" label="Program" error={show('programId')}>
                <select id="programId" value={values.programId} onChange={set('programId')} onBlur={blur('programId')}
                  aria-invalid={!!show('programId')} aria-describedby="programId-err">
                  <option value="">Pilih program</option>
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.grades})</option>
                  ))}
                </select>
              </Field>
              <Field id="branch" label="Cabang" error={show('branch')} hint="Daftar cabang adalah data contoh.">
                <select id="branch" value={values.branch} onChange={set('branch')} onBlur={blur('branch')}
                  aria-invalid={!!show('branch')} aria-describedby="branch-err">
                  {branches.map((b) => (<option key={b}>{b}</option>))}
                </select>
              </Field>
            </div>
            <div className={`field field--check ${show('agree') ? 'has-error' : ''}`}>
              <label className="check">
                <input id="agree" type="checkbox" checked={values.agree} onChange={set('agree')} onBlur={blur('agree')} />
                <span>Saya setuju data ini digunakan untuk keperluan pendaftaran.</span>
              </label>
              {show('agree') && <span className="field__error" role="alert">{errors.agree}</span>}
            </div>
            <button type="submit" className="btn btn--primary btn--lg btn--block">
              Kirim pendaftaran <Icon name="arrow" size={20} />
            </button>
          </form>

          <aside className="register__aside">
            <div className="card">
              <h2>Alur setelah mendaftar</h2>
              <ol className="steps steps--compact">
                {steps.map((s, i) => (
                  <li className="step" key={s.title}>
                    <span className="step__num">{i + 1}</span>
                    <div><h3>{s.title}</h3><p>{s.text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="card card--navy">
              <h2>Butuh bantuan?</h2>
              <p><Icon name="phone" size={18} /> 021-78844449</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
