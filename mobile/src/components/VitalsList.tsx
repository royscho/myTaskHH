import { FlatList, View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Vital } from '../types'

interface Props {
  vitals: Vital[]
  onDelete: (id: number) => void
  onEdit: (vital: Vital) => void
}

export function VitalsList({ vitals, onDelete, onEdit }: Props) {
  if (!vitals.length) return <Text style={s.empty}>No records yet.</Text>
  return (
    <FlatList
      data={vitals}
      keyExtractor={v => String(v.id)}
      renderItem={({ item: v }) => (
        <View style={s.row}>
          <Text style={s.label}>{v.label}</Text>
          <Text>{v.systolic}/{v.diastolic} mmHg</Text>
          {v.notes ? <Text style={s.notes}>{v.notes}</Text> : null}
          <View style={s.actions}>
            <TouchableOpacity onPress={() => onEdit(v)} style={s.btn}>
              <Text>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(v.id)} style={s.btn}>
              <Text style={{ color: 'red' }}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    />
  )
}

const s = StyleSheet.create({
  empty:   { textAlign: 'center', marginTop: 32, color: '#888' },
  row:     { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label:   { fontWeight: 'bold' },
  notes:   { color: '#666', fontSize: 12 },
  actions: { flexDirection: 'row', marginTop: 4 },
  btn:     { marginRight: 12 },
})
