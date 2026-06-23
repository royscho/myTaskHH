import { useState } from 'react'
import { View, Button, StyleSheet, SafeAreaView } from 'react-native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../App'
import { useVitals } from '../hooks/useVitals'
import { VitalsList } from '../components/VitalsList'
import { StatsPanel } from '../components/StatsPanel'
import { formatVitals, computeStats } from '../utils/vitalsOps'

type Nav = NativeStackNavigationProp<RootStackParamList, 'List'>

export function ListScreen() {
  const nav = useNavigation<Nav>()
  const { data, remove } = useVitals()
  const formatted = formatVitals(data)
  const stats = computeStats(data)

  return (
    <SafeAreaView style={s.container}>
      <StatsPanel stats={stats} />
      <View style={s.addBtn}>
        <Button title="Add Vital" onPress={() => nav.navigate('Form', {})} />
      </View>
      <VitalsList
        vitals={formatted}
        onEdit={vital => nav.navigate('Form', { vital })}
        onDelete={id => remove.mutate(id)}
      />
    </SafeAreaView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  addBtn:    { marginBottom: 8 },
})
