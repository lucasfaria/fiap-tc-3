import { FirebaseApp, getApp, getApps, initializeApp } from "firebase/app"
import { Auth, getAuth, initializeAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDQia23xxChwfgB42ML0LDMZRrE3G8tCWY",
  authDomain: "fiap-24083.firebaseapp.com",
  projectId: "fiap-24083",
  storageBucket: "fiap-24083.firebasestorage.app",
  messagingSenderId: "798761200667",
  appId: "1:798761200667:web:9734e131d104c9f8cf1cbe",
}

// Initialize Firebase
let app: FirebaseApp
let auth: Auth
let db: ReturnType<typeof getFirestore>

if (!getApps().length) {
  app = initializeApp(firebaseConfig)
  auth = initializeAuth(app)
  db = getFirestore(app)
} else {
  app = getApp()
  auth = getAuth(app)
  db = getFirestore(app)
}

export { app, auth, db }
