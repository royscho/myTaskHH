import { View, Text, StyleSheet } from 'react-native'
import { LocalStats } from '../types'

interface Props {
  stats: LocalStats
}

export function StatsPanel({ stats }: Props) {
  if (!stats.count) return null
  const avg = (stats.totalBpm / stats.count).toFixed(1)
  return (
    <View style={s.panel}>
      <Text style={s.text}>
        {stats.count} records | Avg BPM: {avg} | Min: {stats.minBpm} | Max:{' '}
        {stats.maxBpm}
      </Text>
    </View>
  )
}

const s = StyleSheet.create({
  panel: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 4,
    marginBottom: 8,
  },
  text: { fontSize: 13 },
})
