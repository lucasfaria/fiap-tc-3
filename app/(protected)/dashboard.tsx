import Balance from "@/components/compBalance"
import LastTransactions from "@/components/compLastTransactions"
import MonthlyChart from "@/components/compMonthlyChart"
import User from "@/components/compUser"
import { router } from "expo-router"
import { Pressable, ScrollView, StyleSheet, Text } from "react-native"

export default function Dashboard() {
  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <User />
      <Balance />
      <LastTransactions limit={5} />
      <MonthlyChart />
      <Pressable
        style={styles.button}
        onPress={() => router.replace("/(protected)/transactions")}
      >
        <Text style={styles.textStyle}>Ver todas</Text>
      </Pressable>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 4,
    padding: 10,
    elevation: 2,
    marginBottom: 24,
    backgroundColor: "#5EDE99",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
})
