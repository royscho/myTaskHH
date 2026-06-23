import { memo, useCallback } from 'react'
import { FlatList, View, Text, TouchableOpacity, StyleSheet, Alert, RefreshControl } from 'react-native'
import { Vital } from '../types'

interface Props {
  vitals: Vital[]
  onDelete: (id: number) => void
  onEdit: (vital: Vital) => void
  onRefresh: () => void
  refreshing: boolean
}

export const VitalsList = memo(function VitalsListInner({ vitals, onDelete, onEdit, onRefresh, refreshing }: Props) {
  const renderItem = useCallback(({ item: v }: { item: Vital }) => (
    <View style={s.row}>
      <Text style={s.label}>{v.label}</Text>
      <Text>{v.systolic}/{v.diastolic} mmHg</Text>
      {v.notes ? <Text style={s.notes}>{v.notes}</Text> : null}
      <View style={s.actions}>
        <TouchableOpacity onPress={() => onEdit(v)} style={s.btn}>
          <Text>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            Alert.alert('Delete', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => onDelete(v.id) },
            ])
          }
          style={s.btn}
        >
          <Text style={s.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  ), [onEdit, onDelete])

  return (
    <FlatList
      data={vitals}
      keyExtractor={v => String(v.id)}
      contentContainerStyle={s.list}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      ListEmptyComponent={<View style={s.emptyWrap}><Text style={s.empty}>No records yet.</Text></View>}
      renderItem={renderItem}
    />
  )
})

const s = StyleSheet.create({
  list:       { flexGrow: 1 },
  emptyWrap:  { flex: 0.7, alignItems: 'center', justifyContent: 'center' },
  empty:      { textAlign: 'center', marginTop: 32, color: '#888' },
  row:        { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label:      { fontWeight: 'bold' },
  notes:      { color: '#666', fontSize: 12 },
  actions:    { flexDirection: 'row', marginTop: 4 },
  btn:        { marginRight: 12 },
  deleteText: { color: 'red' },
})
