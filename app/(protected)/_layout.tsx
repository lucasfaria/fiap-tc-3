import { HapticTab } from "@/components/haptic-tab"
import { Colors } from "@/constants/theme"
import { useColorScheme } from "@/hooks/use-color-scheme"
import { Tabs } from "expo-router"
import { House, UserRound, Wallet } from "lucide-react-native"
import { useAuth } from "../../context/AuthContext"

export default function ProtectedLayout() {
  const { isAuthenticated } = useAuth()
  const colorScheme = useColorScheme() as "light" | "dark"

  if (!isAuthenticated) {
    return null
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Resumo",
          tabBarIcon: ({ color }) => <House size={10} color={color} />,
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Transações",
          tabBarIcon: ({ color }) => <Wallet color={color} size={10} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => <UserRound size={10} color={color} />,
        }}
      />
    </Tabs>
  )
}
