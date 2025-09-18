import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAcc } from "../hooks/useAcc"; // custom hook to access context

export default function SignIn() {
  const { email, setEmail, password, setPassword, fetchAcc } = useAcc();
  const [security, setSecurity] = useState(true);
  const [isValidEmail, setIsValidEmail] = useState(true);
  const router = useRouter();

  const validateEmail = (text) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValidEmail(emailRegex.test(text));
  };

  
  const handleSignIn = async () => {
    if (!isValidEmail || email.trim() === "" || password.trim() === "") {
      return;
    }

    // fetchAcc now returns a boolean to indicate success
    const success = await fetchAcc(email, password);

    if (success) {
      Alert.alert("Successful!", "You have signed in successfully.");
      router.push("/tabs/notes");
    } else {
      Alert.alert("Login Failed", "Invalid email or password.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>NOTEMAKER</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Email"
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
            placeholder="Password"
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
            { backgroundColor: isValidEmail ? "#111" : "gray" },
          ]}
          onPress={handleSignIn}
          disabled={!isValidEmail}
        >
          <Text style={styles.buttonText}>SIGN IN</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          No Account?{" "}
          <Text style={styles.link} onPress={() => router.push("/signup")}>
            Sign Up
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
