import { Link, router } from "expo-router"
import { useEffect, useState } from "react"
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { useAuth } from "../../context/AuthContext"

export default function Login() {
  const { login, isAuthenticated } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // verificar se o já existe um usuário autenticado
  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(protected)/dashboard")
    }
  }, [isAuthenticated])

  if (isAuthenticated) {
    return null
  }

  const handleLogin = async () => {
    setIsLoading(true)
    setError("")

    try {
      const isAuthenticated = await login(email, password)
      if (isAuthenticated) {
        router.replace("/(protected)/dashboard")
      } else {
        setError("Email ou senha inválidos.")
      }
    } catch (error) {
      setError("Falha no login. Por favor, tente novamente.")
      console.error("Login error:", error)
    } finally {
      setIsLoading(false)
    }
  }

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
        Olá!
      </Text>

      {error ? (
        <Text style={{ color: "red", marginBottom: 16 }}>{error}</Text>
      ) : null}

      <TextInput
        placeholder="Email"
        placeholderTextColor="#333"
        value={email}
        onChangeText={setEmail}
        editable={!isLoading}
        style={styles.input}
      />

      <TextInput
        placeholder="Senha"
        placeholderTextColor="#333"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        editable={!isLoading}
        style={styles.input}
      />
      <Pressable
        style={styles.button}
        onPress={handleLogin}
        disabled={isLoading}
      >
        <Text>{isLoading ? "Autenticando usuário..." : "Entrar"}</Text>
      </Pressable>
      <Link href="/signup" style={{ marginTop: 16, color: "white" }}>
        Não tem uma conta? Inscreva-se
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
    color: "#333",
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
