import { useAuth } from "@/context/AuthContext"
import { db } from "@/firebase/config"
import { collection, onSnapshot, query, where } from "firebase/firestore"
import { createContext, useContext, useEffect, useMemo, useState } from "react"

export type Transaction = {
  id: string
  type: "income" | "expense"
  title: string
  value: number
  category?: string
  description?: string
  timestamp?: { seconds: number; nanoseconds: number }
}

export type Category = {
  id: string
  title: string
  type: "income" | "expense"
}

type TransactionsContextType = {
  transactions: Transaction[]
  categories: Category[]
  loading: boolean
  getBalance: () => number
  getByType: (type: "income" | "expense") => Transaction[]
  getByCategory: (category: string) => Transaction[]
  getByMonth: (month: number, year: number) => Transaction[]
  getMonthlySummary: (
    month: number,
    year: number
  ) => {
    income: number
    expense: number
    balance: number
  }
}

const TransactionsContext = createContext<TransactionsContextType>(
  {} as TransactionsContextType
)

export function TransactionsProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.user?.uid) return

    const q = query(
      collection(db, "transactions"),
      where("userId", "==", user.user.uid)
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Transaction[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Transaction[]

      setTransactions(list)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [user?.user?.uid])

  useEffect(() => {
    const q = query(collection(db, "transaction-categories"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Category[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Category, "id">),
      }))
      setCategories(list)
    })
    return () => unsubscribe()
  }, [])

  const getBalance = useMemo(
    () => () =>
      transactions.reduce(
        (acc, t) => acc + (t.type === "income" ? t.value : -t.value),
        0
      ),
    [transactions]
  )

  const getByType = useMemo(
    () => (type: "income" | "expense") =>
      transactions.filter((t) => t.type === type),
    [transactions]
  )

  const getByCategory = useMemo(
    () => (category: string) =>
      transactions.filter(
        (t) => t.category?.toLowerCase() === category.toLowerCase()
      ),
    [transactions]
  )

  const getByMonth = useMemo(
    () => (month: number, year: number) =>
      transactions.filter((t) => {
        if (!t.timestamp?.seconds) return false
        const date = new Date(t.timestamp.seconds * 1000)
        return date.getMonth() + 1 === month && date.getFullYear() === year
      }),
    [transactions]
  )

  const getMonthlySummary = useMemo(
    () => (month: number, year: number) => {
      const filtered = transactions.filter((t) => {
        if (!t.timestamp?.seconds) return false
        const date = new Date(t.timestamp.seconds * 1000)
        return date.getMonth() + 1 === month && date.getFullYear() === year
      })

      const income = filtered
        .filter((t) => t.type === "income")
        .reduce((acc, t) => acc + t.value, 0)

      const expense = filtered
        .filter((t) => t.type === "expense")
        .reduce((acc, t) => acc + t.value, 0)

      return {
        income,
        expense,
        balance: income - expense,
      }
    },
    [transactions]
  )

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        categories,
        loading,
        getBalance,
        getByType,
        getByCategory,
        getByMonth,
        getMonthlySummary,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  )
}

export function useTransactions() {
  return useContext(TransactionsContext)
}
