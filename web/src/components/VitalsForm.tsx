import { useState } from 'react'
import { VitalBody, Vital } from '../types'

interface FormState {
  bpm: string
  systolic: string
  diastolic: string
  notes: string
}

interface Props {
  initial?: Vital | null
  onSubmit: (data: VitalBody) => void
  onCancel: () => void
}

function validate(form: FormState): Record<string, string> {
  const e: Record<string, string> = {}
  const bpm = Number(form.bpm),
    sys = Number(form.systolic),
    dia = Number(form.diastolic)
  if (!bpm || bpm < 30 || bpm > 250) e.bpm = 'BPM must be 30–250'
  if (!sys || sys < 70 || sys > 250) e.systolic = 'Systolic must be 70–250'
  if (!dia || dia < 40 || dia > 150) e.diastolic = 'Diastolic must be 40–150'
  if (dia >= sys && !e.diastolic)
    e.diastolic = 'Diastolic must be less than systolic'
  if (form.notes.length > 500) e.notes = 'Notes max 500 chars'
  return e
}

export function VitalsForm({ initial = null, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<FormState>(
    initial
      ? {
          bpm: String(initial.bpm),
          systolic: String(initial.systolic),
          diastolic: String(initial.diastolic),
          notes: initial.notes ?? '',
        }
      : { bpm: '', systolic: '', diastolic: '', notes: '' },
  )
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    onSubmit({
      bpm: Number(form.bpm),
      systolic: Number(form.systolic),
      diastolic: Number(form.diastolic),
      notes: form.notes || null,
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      {(['bpm', 'systolic', 'diastolic'] as const).map(field => (
        <div key={field} style={{ marginBottom: 8 }}>
          <label>{field}: </label>
          <input type="number" value={form[field]} onChange={set(field)} />
          {errors[field] && (
            <span style={{ color: 'red', marginLeft: 4 }}>{errors[field]}</span>
          )}
        </div>
      ))}
      <div style={{ marginBottom: 8 }}>
        <label>notes: </label>
        <input value={form.notes} onChange={set('notes')} maxLength={500} />
        {errors.notes && (
          <span style={{ color: 'red', marginLeft: 4 }}>{errors.notes}</span>
        )}
      </div>
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>
        Cancel
      </button>
    </form>
  )
}
