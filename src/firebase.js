import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ここにFirebaseコンソールからコピーした設定を貼り付けてください
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "hamuster-project.firebaseapp.com",
  projectId: "hamuster-project",
  storageBucket: "hamuster-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// Firebaseアプリの初期化
const app = initializeApp(firebaseConfig);

// Firestoreデータベースのインスタンスをエクスポート
export const db = getFirestore(app);