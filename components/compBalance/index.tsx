import { useTransactions } from "@/context/TransactionsContext"
import { ActivityIndicator, StyleSheet, Text, View } from "react-native"

export default function Balance() {
  const { getBalance, loading } = useTransactions()
  const balance = getBalance()

  return (
    <View
      style={{
        ...styles.balanceBox,
        backgroundColor: balance > 0 ? "#34C759" : "#F26666",
      }}
    >
      <Text style={styles.text}>Saldo</Text>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Text style={styles.balance}>
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(balance)}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  balanceBox: {
    borderRadius: 12,
    padding: 24,
    marginVertical: 16,
    color: "#ffffff",
  },
  text: {
    fontSize: 16,
    color: "#ffffff",
  },
  balance: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
  },
})
