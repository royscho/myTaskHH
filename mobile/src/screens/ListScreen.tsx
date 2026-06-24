import { useState, useCallback, useMemo } from 'react'
import { View, Button, TextInput, StyleSheet } from 'react-native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../App'
import { useVitals } from '../hooks/useVitals'
import { VitalsList } from '../components/VitalsList'
import { StatsPanel } from '../components/StatsPanel'
import { formatVitals, computeStats, filterByNotes } from '../utils/vitalsOps'
import { Vital } from '../types'

type Nav = NativeStackNavigationProp<RootStackParamList, 'List'>

export function ListScreen() {
  const nav = useNavigation<Nav>()
  const { data, remove, refetch, isLoading } = useVitals()
  const [search, setSearch] = useState('')

  const filtered = useMemo(
    () => (search ? filterByNotes(data, search) : data),
    [data, search],
  )
  const formatted = useMemo(() => formatVitals(filtered), [filtered])
  const stats = useMemo(() => computeStats(data), [data])

  const handleEdit = useCallback(
    (vital: Vital) => nav.navigate('Form', { vital }),
    [nav],
  )
  const handleDelete = useCallback((id: number) => remove.mutate(id), [remove])
  const handleAdd = useCallback(() => nav.navigate('Form', {}), [nav])

  return (
    <View style={s.container}>
      <StatsPanel stats={stats} />
      <TextInput
        style={s.search}
        placeholder="Search notes..."
        value={search}
        onChangeText={setSearch}
        clearButtonMode="while-editing"
      />
      <View style={s.addBtn}>
        <Button title="Add Vital" onPress={handleAdd} />
      </View>
      <VitalsList
        vitals={formatted}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onRefresh={refetch}
        refreshing={isLoading === true}
      />
    </View>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
  },
  addBtn: { marginBottom: 8 },
})
