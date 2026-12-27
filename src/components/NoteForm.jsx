import { useState } from 'react'
import { validateNote } from '../utils/validateNote.js'

const EMPTY = { name: '', text: '' }

export default function NoteForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY) // form state
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    setSaved(false)
    if (errors[name]) setErrors(validateNote(next))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateNote(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSubmit({ name: values.name.trim(), text: values.text.trim() })
    setValues(EMPTY)
    setSaved(true)
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Nama</span>
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'error-name' : undefined}
        />
      </label>
      {errors.name && <p id="error-name" className="error">{errors.name}</p>}

      <label className="field">
        <span>Catatan</span>
        <textarea
          name="text"
          rows="3"
          value={values.text}
          onChange={handleChange}
          aria-invalid={Boolean(errors.text)}
          aria-describedby={errors.text ? 'error-text' : undefined}
        />
      </label>
      {errors.text && <p id="error-text" className="error">{errors.text}</p>}

      <button className="btn primary" type="submit">Simpan catatan</button>
      <p role="status">{saved ? 'Catatan tersimpan di browser ini.' : ''}</p>
    </form>
  )
}