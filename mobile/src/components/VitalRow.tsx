import { memo } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import { Vital } from '../types'

export interface VitalRowProps {
  vital: Vital
  onEdit: (vital: Vital) => void
  onDelete: (id: number) => void
}

export const VitalRow = memo(
  ({ vital: v, onEdit, onDelete }: VitalRowProps) => (
    <View style={s.row}>
      <Text style={s.label}>{v.label}</Text>
      <Text>
        {v.systolic}/{v.diastolic} mmHg
      </Text>
      {v.notes ? <Text style={s.notes}>{v.notes}</Text> : null}
      <View style={s.actions}>
        <TouchableOpacity onPress={() => onEdit(v)} style={s.btn}>
          <Text>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            Alert.alert('Delete', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Delete',
                style: 'destructive',
                onPress: () => onDelete(v.id),
              },
            ])
          }
          style={s.btn}
        >
          <Text style={s.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  ),
)

const s = StyleSheet.create({
  row: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { fontWeight: 'bold' },
  notes: { color: '#666', fontSize: 12 },
  actions: { flexDirection: 'row', marginTop: 4 },
  btn: { marginRight: 12 },
  deleteText: { color: 'red' },
})
