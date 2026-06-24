import { useState } from 'react'
import { View, Text, TextInput, Button, StyleSheet } from 'react-native'
import { Vital, VitalBody } from '../types'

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
  const set = (field: keyof FormState) => (val: string) =>
    setForm(f => ({ ...f, [field]: val }))

  const handleSubmit = () => {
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
    <View style={s.container}>
      {(['bpm', 'systolic', 'diastolic'] as const).map(field => (
        <View key={field} style={s.field}>
          <Text>{field}</Text>
          <TextInput
            style={s.input}
            keyboardType="numeric"
            value={form[field]}
            onChangeText={set(field)}
          />
          {errors[field] && <Text style={s.err}>{errors[field]}</Text>}
        </View>
      ))}
      <View style={s.field}>
        <Text>notes</Text>
        <TextInput
          style={s.input}
          value={form.notes}
          onChangeText={set('notes')}
          maxLength={500}
        />
      </View>
      <Button title="Save" onPress={handleSubmit} />
      <Button title="Cancel" onPress={onCancel} color="#888" />
    </View>
  )
}

const s = StyleSheet.create({
  container: { padding: 16 },
  field: { marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 4, padding: 8 },
  err: { color: 'red', fontSize: 12 },
})
