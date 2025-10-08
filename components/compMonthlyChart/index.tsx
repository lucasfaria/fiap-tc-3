import { useTransactions } from "@/context/TransactionsContext"
import { Timestamp } from "firebase/firestore"
import { useMemo } from "react"
import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import { BarChart } from "react-native-gifted-charts"

type Transaction = {
  id: string
  category: string
  timestamp: Timestamp
  title: string
  type: "income" | "expense"
  userId: string
  value: number
}

export default function MonthlyChart() {
  const { transactions, loading } = useTransactions()

  // 🔹 Transforma transações em dados de gráfico
  const stackedChartData = useMemo(() => {
    if (loading) return []

    const monthLabels = [
      "Jan",
      "Fev",
      "Mar",
      "Abr",
      "Mai",
      "Jun",
      "Jul",
      "Ago",
      "Set",
      "Out",
      "Nov",
      "Dez",
    ]

    type MonthlyTotals = {
      [key: string]: {
        income: number
        expense: number
        label: string
      }
    }

    const monthlyTotals = transactions.reduce((acc: MonthlyTotals, t) => {
      if (!t.timestamp?.seconds) return acc

      const date = new Date(t.timestamp.seconds * 1000)
      const month = date.getMonth()
      const year = date.getFullYear()
      const key = `${year}-${month}`

      if (!acc[key]) {
        acc[key] = {
          income: 0,
          expense: 0,
          label: monthLabels[month],
        }
      }

      if (t.type === "income") acc[key].income += t.value
      else if (t.type === "expense") acc[key].expense += t.value

      return acc
    }, {} as MonthlyTotals)

    const sortedKeys = Object.keys(monthlyTotals).sort()

    return sortedKeys.map((key) => {
      const { income, expense, label } = monthlyTotals[key]
      return {
        label,
        stacks: [
          { value: income, color: "#5EDE99" },
          { value: -Math.abs(expense), color: "#F26666" },
        ],
      }
    })
  }, [transactions, loading])

  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={styles.header}>Demonstrativo Mensal</Text>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <BarChart
          width={300}
          rotateLabel
          noOfSections={4}
          stackData={stackedChartData}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
})
