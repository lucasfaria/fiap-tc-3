import { useTransactions } from "@/context/TransactionsContext"
import { Picker } from "@react-native-picker/picker"
import { useCallback, useEffect, useState } from "react"
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native"
import Icon from "react-native-vector-icons/FontAwesome"

export default function AllTransactions({ limit }: { limit: number }) {
  const { transactions, categories, loading } = useTransactions()

  // filtros
  const [titleFilter, setTitleFilter] = useState("")
  const [typeFilter, setTypeFilter] = useState(["income", "expense"])
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [filtered, setFiltered] = useState(transactions)

  // scroll
  const [visibleLimit, setVisibleLimit] = useState(limit)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  // tratando a mudança do tipo de transação
  const handleTypeFilterChange = ({
    type,
  }: {
    type: "income" | "expense" | "all"
  }) => {
    let resetCategories = []
    categories
      .filter((cat) => cat.type === type)
      .forEach((cat) => resetCategories.push(cat.title))
    setCategoryFilter(resetCategories)
    if (type === "all") {
      setTypeFilter(["income", "expense"])
    } else {
      setTypeFilter([type])
    }
  }

  useEffect(() => {
    let list = transactions

    // filtrar por título
    list = list.filter((t) =>
      t.title.toLowerCase().includes(titleFilter.toLowerCase())
    )

    // filtrar por tipo
    list = list.filter((t) => typeFilter.includes(t.type))

    // filtrar por categoria
    if (categoryFilter && categoryFilter.length > 0) {
      const categories = Array.isArray(categoryFilter)
        ? categoryFilter
        : [categoryFilter]
      list = list.filter((t) => categories.includes(t.category || ""))
    }

    // ordena por data
    list = list.sort((a, b) => b.timestamp.toMillis() - a.timestamp.toMillis())

    // aplica limite
    setFiltered(list.slice(0, visibleLimit))
  }, [transactions, typeFilter, categoryFilter, visibleLimit, titleFilter])

  const handleLoadMore = useCallback(() => {
    if (isLoadingMore) return
    setIsLoadingMore(true)

    if (visibleLimit >= transactions.length) {
      setIsLoadingMore(false)
      return
    }

    setTimeout(() => {
      setVisibleLimit((prev) => prev + limit)
      setIsLoadingMore(false)
    }, 500)
  }, [isLoadingMore, limit])

  if (loading) {
    return <ActivityIndicator size="large" />
  }

  return (
    <View>
      <View>
        <Text style={styles.header}>Todas as Transações</Text>
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          marginBottom: 16,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Filtrar:</Text>

        <Pressable
          style={[styles.filterButton, { backgroundColor: "#5EDE99" }]}
          onPress={() => handleTypeFilterChange({ type: "income" })}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Receitas</Text>
        </Pressable>
        <Pressable
          style={[styles.filterButton, { backgroundColor: "#FF6B6B" }]}
          onPress={() => handleTypeFilterChange({ type: "expense" })}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Despesas</Text>
        </Pressable>
        <Pressable
          style={styles.filterButton}
          onPress={() => handleTypeFilterChange({ type: "all" })}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Todas</Text>
        </Pressable>
      </View>

      <View style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <Picker
          selectedValue={categoryFilter}
          onValueChange={(itemValue) => setCategoryFilter(itemValue)}
          style={styles.input}
        >
          <Picker.Item label="Filtrar por categoria" value="" />
          {categories
            .filter((cat) => typeFilter.includes(cat.type))
            .map((cat) => (
              <Picker.Item key={cat.id} label={cat.title} value={cat.title} />
            ))}
        </Picker>
        <TextInput
          style={styles.input}
          placeholder="Filtrar por título"
          value={titleFilter}
          onChangeText={setTitleFilter}
        />
      </View>

      {transactions.length > 0 && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  borderBottomWidth: 1,
                  borderBottomColor: "#BEBEBE",
                  paddingBottom: 8,
                  marginBottom: 8,
                  alignItems: "center",
                }}
              >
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
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <View
                  style={{
                    ...styles.iconBox,
                    backgroundColor:
                      item.type === "income" ? "#E0FFF0" : "#FFE0E0",
                  }}
                >
                  {item.type === "income" ? (
                    <Icon name="check" size={20} color="#5EDE99" />
                  ) : (
                    <Icon name="close" size={20} color="#F26666" />
                  )}
                </View>
                <View>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.value}>R$ {item.value}</Text>
                </View>
                <View style={{ marginLeft: "auto" }}>
                  <Text>{item.timestamp.toDate().toLocaleDateString()}</Text>
                </View>
              </View>
            </View>
          )}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.1}
          ListFooterComponent={
            isLoadingMore ? (
              <ActivityIndicator style={{ marginVertical: 10 }} />
            ) : null
          }
        />
      )}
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
  input: {
    borderWidth: 1,
    marginVertical: 4,
    padding: 10,
    borderRadius: 8,
    borderColor: "#ccc",
    backgroundColor: "#fff",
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
  filterButton: {
    backgroundColor: "#5D5C5D",
    fontWeight: "bold",
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 8,
    borderRadius: 8,
    marginVertical: 4,
  },
})
