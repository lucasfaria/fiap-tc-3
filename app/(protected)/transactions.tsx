import AllTransactions from "@/components/compAllTransactions"
import Balance from "@/components/compBalance"
import User from "@/components/compUser"
import { useAuth } from "@/context/AuthContext"
import { useTransactions } from "@/context/TransactionsContext"
import { Picker } from "@react-native-picker/picker"
import { addDoc, collection } from "firebase/firestore"
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage"
import { useState } from "react"
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native"
import Icon from "react-native-vector-icons/FontAwesome"
import { db } from "../../firebase/config"

export default function TransactionView() {
  const { user } = useAuth()

  // estado do modal
  const [modalVisible, setModalVisible] = useState(false)

  // estados dos inputs
  const [title, setTitle] = useState("")
  const [value, setValue] = useState("")
  const [category, setCategory] = useState("")
  const [receipt, setReceipt] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)

  // tratando campo valor para aceitar apenas números e ponto
  const handleValueChange = (inputValue: string) => {
    const regex = /^[0-9]*\.?[0-9]*$/

    if (regex.test(inputValue) || inputValue === "") {
      setValue(inputValue)
    }
  }

  // categorias do contexto
  const { categories, loading } = useTransactions()

  // alternar tipo de transação
  const [transactionType, setTransactionType] = useState<"income" | "expense">(
    "income"
  )

  // filtrar categorias com base no tipo de transação
  const filteredCategories = categories.filter(
    (c) => c.type === transactionType
  )

  // tratar campo de arquivo
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceipt(e.target.files[0])
    }
  }

  // tratar seletor do tipo de transação
  const handleTransactionType = (type: "income" | "expense") => {
    // resetar categoria ao mudar o tipo
    setCategory("")
    setTransactionType(type)
  }

  // mensagem para o usuário
  const [message, setMessage] = useState("")

  // tratar envio bem-sucedido do formulário
  const [success, setSuccess] = useState(false)

  // tratar falha do envio do formulário
  const [error, setError] = useState(false)

  // send data to firestore
  const handleSubmit = async () => {
    if (!title || !value || !category) {
      setMessage("Por favor, preencha todos os campos.")
      setError(true)
      setSuccess(false)
      setTimeout(() => {
        setError(false)
        setMessage("")
      }, 3000)
      return
    }

    let fileUrl = null

    try {
      if (receipt) {
        setUploading(true)

        const storage = getStorage()

        const fileName = `${new Date().getTime()}_${receipt.name}`

        const storageRef = ref(storage, `receipts/${fileName}`)

        const uploadTask = await uploadBytes(storageRef, receipt)

        fileUrl = await getDownloadURL(uploadTask.ref)

        if (fileUrl) {
          setUploading(false)
        }
      }

      await addDoc(collection(db, "transactions"), {
        title: title,
        value: Number(value),
        category: category,
        timestamp: new Date(),
        type: transactionType,
        userId: user?.user.uid,
        receiptUrl: fileUrl,
      })
      setTitle("")
      setValue("")
      setCategory("")
      setReceipt(null)
      setSuccess(true)
      setMessage("Transação cadastrada com sucesso!")
      setTimeout(() => {
        setSuccess(false)
        setMessage("")
      }, 3000)
    } catch (e) {
      console.error("Erro ao adicionar documento: ", e)
    }
  }

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <User />
      <Balance />

      <Pressable
        style={[styles.button, styles.buttonOpen]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.textStyle}>Nova transação</Text>
      </Pressable>

      <AllTransactions limit={10} />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.")
          setModalVisible(!modalVisible)
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Pressable
              onPress={() => setModalVisible(!modalVisible)}
              style={{ position: "absolute", right: 12, top: 12 }}
            >
              <Icon name="close" size={20} color="#333" />
            </Pressable>
            <Text style={styles.modalText}>Nova transação</Text>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <Pressable
                onPress={() => handleTransactionType("income")}
                style={[
                  styles.toggleButton,
                  transactionType === "income" && {
                    backgroundColor: "#5EDE99",
                  },
                ]}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                  Nova Receita
                </Text>
              </Pressable>
              <Pressable
                onPress={() => handleTransactionType("expense")}
                style={[
                  styles.toggleButton,
                  transactionType === "expense" && {
                    backgroundColor: "#FF6B6B",
                  },
                ]}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                  Nova Despesa
                </Text>
              </Pressable>
            </View>

            <TextInput
              style={styles.input}
              onChangeText={setTitle}
              value={title}
              placeholder="Digite o título"
            />

            <TextInput
              style={styles.input}
              onChangeText={handleValueChange}
              value={value}
              placeholder="Digite o valor"
              keyboardType="numeric"
            />

            {!loading && (
              <Picker
                selectedValue={category}
                onValueChange={(itemValue) => setCategory(itemValue)}
                style={styles.input}
              >
                <Picker.Item label="Selecione a categoria" value="" />
                {filteredCategories.map((cat) => (
                  <Picker.Item
                    key={cat.id}
                    label={`${cat.title}`}
                    value={cat.title}
                  />
                ))}
              </Picker>
            )}
            <View>
              <input
                type="file"
                style={styles.input}
                onChange={handleFileChange}
              />
            </View>
            <Pressable>
              <Text
                style={[styles.button, styles.buttonOpen]}
                onPress={handleSubmit}
              >
                Cadastrar
              </Text>
            </Pressable>
            {success && (
              <Text style={{ color: "green", marginTop: 10 }}>{message}</Text>
            )}

            {error && (
              <Text style={{ color: "red", marginTop: 10 }}>{message}</Text>
            )}

            {uploading && (
              <Text style={{ color: "red", marginTop: 10 }}>
                Enviando comprovante...
              </Text>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  toggleButton: {
    backgroundColor: "#5D5C5D",
    fontWeight: "bold",
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 8,
    borderRadius: 8,
    marginVertical: 4,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: "90%",
  },
  button: {
    borderRadius: 4,
    padding: 10,
    elevation: 2,
    marginBottom: 24,
  },
  buttonOpen: {
    backgroundColor: "#5EDE99",
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: {
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    borderColor: "#ccc",
  },
})
