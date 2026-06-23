import { useState } from 'react'
import { View, Button, TextInput, StyleSheet } from 'react-native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../App'
import { useVitals } from '../hooks/useVitals'
import { VitalsList } from '../components/VitalsList'
import { StatsPanel } from '../components/StatsPanel'
import { formatVitals, computeStats, filterByNotes } from '../utils/vitalsOps'

type Nav = NativeStackNavigationProp<RootStackParamList, 'List'>

export function ListScreen() {
  const nav = useNavigation<Nav>()
  const { data, remove, refetch, isLoading } = useVitals()
  const [search, setSearch] = useState('')

  const filtered  = search ? filterByNotes(data, search) : data
  const formatted = formatVitals(filtered)
  const stats     = computeStats(data)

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
        <Button title="Add Vital" onPress={() => nav.navigate('Form', {})} />
      </View>
      <VitalsList
        vitals={formatted}
        onEdit={vital => nav.navigate('Form', { vital })}
        onDelete={id => remove.mutate(id)}
        onRefresh={refetch}
        refreshing={isLoading === true}
      />
    </View>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  search:    { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8, marginBottom: 8 },
  addBtn:    { marginBottom: 8 },
})
