import { useTransactions } from "@/context/TransactionsContext"
import { SquareCheckBig, SquareX } from "lucide-react-native"
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native"

type Props = {
  limit: number
}

export default function LastTransactions({ limit }: Props) {
  const { transactions, loading } = useTransactions()

  // Ordena por data mais recente e aplica o limite
  const latestTransactions = transactions
    .filter((t) => t.timestamp?.seconds) // garante que tem data
    .sort((a, b) => b.timestamp!.seconds - a.timestamp!.seconds)
    .slice(0, limit)

  if (loading) {
    return <ActivityIndicator size="large" />
  }

  return (
    <View>
      <Text style={styles.header}>Últimas Transações</Text>

      <FlatList
        data={latestTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.rowHeader}>
              <Text style={styles.id}>{`ID-${item.id.substring(0, 5)}`}</Text>
              <Text
                style={{
                  ...styles.category,
                  backgroundColor:
                    item.type === "income" ? "#E0FFF0" : "#FFE0E0",
                  color: item.type === "income" ? "#5EDE99" : "#F26666",
                }}
              >
                {item.category}
              </Text>
            </View>

            <View style={styles.rowBody}>
              <View
                style={{
                  ...styles.iconBox,
                  backgroundColor:
                    item.type === "income" ? "#E0FFF0" : "#FFE0E0",
                }}
              >
                {item.type === "income" && (
                  <SquareCheckBig size={20} color="#5EDE99" />
                )}

                {item.type === "expense" && (
                  <SquareX size={20} color="#F26666" />
                )}
              </View>

              <View>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.value}>
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(item.value)}
                </Text>
              </View>

              <View style={{ marginLeft: "auto" }}>
                {item.timestamp?.seconds && (
                  <Text>
                    {new Date(item.timestamp.seconds * 1000).toLocaleDateString(
                      "pt-BR"
                    )}
                  </Text>
                )}
              </View>
            </View>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  heading: { fontSize: 18, fontWeight: 400, marginBottom: 16 },
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  item: {
    marginBottom: 15,
    padding: 20,
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
  },
  value: { color: "#5D5C5D", fontSize: 14, fontWeight: "600" },
  id: { fontSize: 12, color: "#888" },
  category: {
    fontSize: 12,
    backgroundColor: "red",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    color: "white",
  },
  title: { fontSize: 16, fontWeight: "700" },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    padding: 12,
  },
  rowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#BEBEBE",
    paddingBottom: 8,
    marginBottom: 8,
    alignItems: "center",
  },
  rowBody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
})
