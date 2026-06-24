import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Vital } from './src/types'
import { ListScreen } from './src/screens/ListScreen'
import { FormScreen } from './src/screens/FormScreen'

export type RootStackParamList = {
  List: undefined
  Form: { vital?: Vital }
}

const Stack = createNativeStackNavigator<RootStackParamList>()
const qc = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="List">
          <Stack.Screen
            name="List"
            component={ListScreen}
            options={{ title: 'Heart Vitals' }}
          />
          <Stack.Screen
            name="Form"
            component={FormScreen}
            options={{ title: 'Vital' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  )
}
