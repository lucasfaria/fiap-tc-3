import Dashboard from "@/app/(protected)/dashboard"
import Transactions from "@/app/(protected)/transactions"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"

const Stack = createNativeStackNavigator()

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Dashboard"
          component={Dashboard}
          options={{ title: "Página Inicial" }}
        />
        <Stack.Screen
          name="Transactions"
          component={Transactions}
          options={{ title: "Transações" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
