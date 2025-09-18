import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAcc } from "../hooks/useAcc";


export default function SignUp() {
  const router = useRouter();
  const [security, setSecurity] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);
  const { createAcc } = useAcc();

  // Email validator function
  const validateEmail = (text) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValidEmail(emailRegex.test(text));
  };

  const signupButton = async () => {
    Keyboard.dismiss();
    if (!isValidEmail || !email || !password) return;

    await createAcc({ email, password });
    setEmail("");
    setPassword("")
    Alert.alert('Account Created', 'You have successfully signed up.')
    router.push('/')
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>NOTEMAKER</Text>
      <Text style={styles.subtitle}>Create your account</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Create Email"
          style={[
            styles.input,
            { borderColor: isValidEmail ? "#ddd" : "red" },
          ]}
          keyboardType="email-address"
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={validateEmail}
          autoCapitalize="none"
        />

        {!isValidEmail && email.length > 0 && (
          <Text style={styles.errorText}>Invalid email address</Text>
        )}

        <View style={styles.passwordWrapper}>
          <TextInput
            placeholder="Create Password"
            secureTextEntry={security}
            style={styles.passwordInput}
            placeholderTextColor="#aaa"
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />

          <TouchableOpacity onPress={() => setSecurity(!security)}>
            <Ionicons
              name={security ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#555"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor:
                isValidEmail && email && password ? "#111" : "#aaa", // disable look
            },
          ]}
          onPress={signupButton}
          disabled={!isValidEmail || !email || !password}
        >
          <Text style={styles.buttonText}>SIGN UP</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Already have an account?{" "}
          <Text style={styles.link} onPress={() => router.push("/")}>
            Sign In
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#cfcfcf",
    padding: 20,
  },
  brand: {
    fontSize: 40,
    fontWeight: "900",
    color: "#111",
    letterSpacing: 2,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 20,
    color: "#555",
    marginBottom: 40,
  },
  form: {
    width: "100%",
    alignItems: "center",
  },
  input: {
    width: "90%",
    height: 50,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  errorText: {
    width: "90%",
    color: "red",
    fontSize: 13,
    marginBottom: 10,
  },
  passwordWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
    height: 50,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
  },
  button: {
    width: "90%",
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 1,
  },
  footer: {
    marginTop: 20,
    fontSize: 14,
    color: "#555",
  },
  link: {
    color: "#111",
    fontWeight: "700",
  },
});
