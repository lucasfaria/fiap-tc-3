import { useAuth } from "@/context/AuthContext"
import { router } from "expo-router"
import { ShieldUser } from "lucide-react-native"
import { Pressable, StyleSheet, Text, View } from "react-native"

export default function User() {
  const { user } = useAuth()

  const getNameFromEmail = ({
    email,
  }: {
    email: string | null | undefined
  }) => {
    if (!email || typeof email !== "string") {
      return ""
    }

    const userName = email
      .split("@")[0]
      .replace(/[._]/g, " ")
      .replace(/[^a-zA-Z\s]/g, "")
      .split(" ")

    const finalName = userName
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")

    return finalName
  }

  return (
    <View style={styles.avatarBox}>
      <Pressable
        style={styles.avatar}
        onPress={() => router.replace("/(protected)/profile")}
      >
        <ShieldUser color="#ffffff" size={20} />
      </Pressable>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "80%",
        }}
      >
        <View style={{ display: "flex" }}>
          <Text style={styles.span}>Olá,</Text>
          <Text style={styles.name}>
            {getNameFromEmail({ email: user?.user.email })}!
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  span: {
    fontSize: 12,
    color: "#BEBEBE",
  },
  avatarBox: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    backgroundColor: "#5EDE99",
    borderRadius: 50,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    fontSize: 24,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  balanceBox: {
    borderRadius: 12,
    padding: 24,
    marginVertical: 16,
  },
  balance: {
    fontSize: 32,
    fontWeight: "bold",
  },
})
