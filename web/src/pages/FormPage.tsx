import { useVitals } from '../hooks/useVitals'
import { VitalsForm } from '../components/VitalsForm'
import { Vital, VitalBody } from '../types'

interface Props {
  vital: Vital | null
  onDone: () => void
}

export function FormPage({ vital, onDone }: Props) {
  const { create, update } = useVitals()

  const handleSubmit = async (data: VitalBody) => {
    if (vital) await update(vital.id, data)
    else await create(data)
    onDone()
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 16 }}>
      <h2>{vital ? 'Edit Vital' : 'Add Vital'}</h2>
      <VitalsForm
        initial={vital}
        onSubmit={data => void handleSubmit(data)}
        onCancel={onDone}
      />
    </div>
  )
}
