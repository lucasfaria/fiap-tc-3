import User from "@/components/compUser"
import { router } from "expo-router"
import { Pressable, ScrollView, StyleSheet, Text } from "react-native"
import { useAuth } from "../../context/AuthContext"

export default function Profile() {
  const { logout } = useAuth()
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <User />
      <Pressable
        style={[styles.button, styles.buttonOpen]}
        onPress={() => {
          logout()
          router.replace("/(auth)/login")
        }}
      >
        <Text style={styles.textStyle}>Sair</Text>
      </Pressable>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16 },
  button: {
    borderRadius: 4,
    padding: 10,
    elevation: 2,
    marginVertical: 24,
  },
  buttonOpen: {
    backgroundColor: "#5EDE99",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
})
