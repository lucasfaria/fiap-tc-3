import { Stack } from "expo-router"
import { StyleSheet } from "react-native"

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="login"
        options={{
          title: "",
          headerStyle: styles.header,
        }}
      />
      <Stack.Screen
        name="signup"
        options={{
          title: "",
          headerStyle: styles.header,
        }}
      />
    </Stack>
  )
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#00CB6A",
    borderWidth: 0,
  },
})
