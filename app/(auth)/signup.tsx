import { Link } from "expo-router"
import { useState } from "react"
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { useAuth } from "../../context/AuthContext"

export default function Signup() {
  const { signUp } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
        backgroundColor: "#00CB6A",
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 40,
          marginBottom: 16,
          textAlign: "center",
        }}
      >
        Cadastrar
      </Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <Pressable
        style={styles.button}
        onPress={() => {
          signUp(email, password)
        }}
      >
        <Text>Cadastrar</Text>
      </Pressable>

      <Link href="/login" style={{ marginTop: 16, color: "white" }}>
        Já possui uma conta? Faça login
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    borderRadius: 8,
    backgroundColor: "#fff",
    marginBottom: 16,
    padding: 12,
    color: "white",
    width: "80%",
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems: "center",
    marginVertical: 4,
    borderRadius: 8,
    color: "#00CB6A",
    width: "80%",
  },
})
