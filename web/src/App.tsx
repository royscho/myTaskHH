import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { ListPage } from './pages/ListPage'
import { ListPageRTK } from './pages/ListPageRTK'
import { FormPage } from './pages/FormPage'
import { selectUi, toggleRTK } from './store/uiSlice'
import { Vital } from './types'

type Page = 'list' | 'form'

export default function App() {
  const [page, setPage] = useState<Page>('list')
  const [editing, setEditing] = useState<Vital | null>(null)
  const { useRTK } = useSelector(selectUi)
  const dispatch = useDispatch()

  const goToForm = (vital: Vital | null = null) => {
    setEditing(vital)
    setPage('form')
  }
  const goToList = () => {
    setEditing(null)
    setPage('list')
  }

  if (page === 'form') return <FormPage vital={editing} onDone={goToList} />

  return (
    <div>
      <div
        style={{
          textAlign: 'center',
          padding: '8px 0',
          borderBottom: '1px solid #eee',
        }}
      >
        <label style={{ fontSize: 13 }}>
          <input
            type="checkbox"
            checked={useRTK}
            onChange={() => dispatch(toggleRTK())}
            style={{ marginRight: 6 }}
          />
          Use RTK Query
        </label>
      </div>
      {useRTK ? (
        <ListPageRTK onAdd={() => goToForm()} onEdit={goToForm} />
      ) : (
        <ListPage onAdd={() => goToForm()} onEdit={goToForm} />
      )}
    </div>
  )
}
