import { useState } from 'react'
import { ListPage } from './pages/ListPage'
import { FormPage } from './pages/FormPage'
import { Vital } from './types'

type Page = 'list' | 'form'

export default function App() {
  const [page, setPage]       = useState<Page>('list')
  const [editing, setEditing] = useState<Vital | null>(null)

  const goToForm = (vital: Vital | null = null) => { setEditing(vital); setPage('form') }
  const goToList = () => { setEditing(null); setPage('list') }

  if (page === 'form') return <FormPage vital={editing} onDone={goToList} />
  return <ListPage onAdd={() => goToForm()} onEdit={goToForm} />
}
