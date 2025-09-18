import { useRouter } from "expo-router";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { createContext, useState } from "react";
import { Alert } from "react-native";
import { db } from "../firebaseConfig";

export const accContext = createContext();

export function AccProvider({ children }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const router = useRouter();
  

  // 🔹 Create account
  async function createAcc(accData) {
    try {
      await addDoc(collection(db, "Users"), accData);
      Alert.alert("Success", "Account created!");
      router.replace("/"); // back to Sign In
    } catch (error) {
      console.error("CreateAcc Error:", error);
      Alert.alert("Error", "Failed to create account.");
    }
  }

  // 🔹 Sign in
  const fetchAcc = async (email, password) => {
    try {
      const q = query(
        collection(db, "Users"),
        where("email", "==", email),
        where("password", "==", password)
      );
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        setUser({ email });
        return true; // ✅ Return true on successful login
      } else {
        return false; // ❌ Return false if no matching account
      }
    } catch (error) {
      console.error("SignIn Error:", error);
      return false;
    }
  };

  // 🔹 Logout
  function logout() {
    setUser(null);
    setEmail("");
    setPassword("");
    router.replace("/"); 
  }

  return (
    <accContext.Provider
      value={{
        email,
        password,
        user,
        setEmail,
        setPassword,
        setUser,     // <-- optional: export setUser if other components need it
        createAcc,
        fetchAcc,
        logout,
      }}
    >
      {children}
    </accContext.Provider>
  );
}
