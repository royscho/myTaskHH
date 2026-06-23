import { useCallback } from 'react'
import { View, Text, StyleSheet, Alert } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App'
import { useVitals } from '../hooks/useVitals'
import { VitalsForm } from '../components/VitalsForm'
import { VitalBody } from '../types'

type Props = NativeStackScreenProps<RootStackParamList, 'Form'>

export function FormScreen({ route, navigation }: Props) {
  const vital = route.params?.vital ?? null
  const { create, update } = useVitals()

  const handleCancel = useCallback(() => navigation.goBack(), [navigation])

  const handleSubmit = async (data: VitalBody) => {
    try {
      if (vital) {
        await update.mutateAsync({ id: vital.id, data })
      } else {
        await create.mutateAsync(data)
      }
      navigation.goBack()
    } catch (e) {
      Alert.alert('Error', (e as Error).message)
    }
  }

  return (
    <View style={s.container}>
      <Text style={s.title}>{vital ? 'Edit Vital' : 'Add Vital'}</Text>
      <VitalsForm
        initial={vital}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </View>
  )
}

const s = StyleSheet.create({
  container: { flex: 1 },
  title:     { fontSize: 20, fontWeight: 'bold', padding: 16 },
})
