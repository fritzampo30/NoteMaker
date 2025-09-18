import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { accContext } from "../../contexts/accContext"; // adjust path if needed

export default function Profile() {
  const { user, logout } = useContext(accContext);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => logout() },
    ]);
  };
  

  return (
    <View style={styles.container}>
      {/* Profile Card */}
      <View style={styles.card}>
        <Ionicons name="person-circle-outline" size={90} color="#333" />
        <Text style={styles.name}>
          {user?.email?.split("@")[0] || "Guest User"}
        </Text>
        <Text style={styles.email}>{user?.email || "No email available"}</Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between", // push content to top & bottom
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingVertical: 40, // spacing from top and bottom
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 30,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    width: "100%",
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginTop: 10,
  },
  email: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});
