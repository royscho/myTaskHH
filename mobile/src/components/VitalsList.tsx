import { useCallback } from 'react'
import { FlatList, View, Text, StyleSheet, RefreshControl } from 'react-native'
import { Vital } from '../types'
import { VitalRow } from './VitalRow'

interface Props {
  vitals: Vital[]
  onDelete: (id: number) => void
  onEdit: (vital: Vital) => void
  onRefresh: () => void
  refreshing: boolean
}

export function VitalsList({
  vitals,
  onDelete,
  onEdit,
  onRefresh,
  refreshing,
}: Props) {
  const renderItem = useCallback(
    ({ item }: { item: Vital }) => (
      <VitalRow vital={item} onEdit={onEdit} onDelete={onDelete} />
    ),
    [onEdit, onDelete],
  )

  return (
    <FlatList
      data={vitals}
      keyExtractor={v => String(v.id)}
      contentContainerStyle={s.list}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      ListEmptyComponent={
        <View style={s.emptyWrap}>
          <Text style={s.empty}>No records yet.</Text>
        </View>
      }
      renderItem={renderItem}
    />
  )
}

const s = StyleSheet.create({
  list: { flexGrow: 1 },
  emptyWrap: { flex: 0.7, alignItems: 'center', justifyContent: 'center' },
  empty: { textAlign: 'center', marginTop: 32, color: '#888' },
})
