import { ScrollView, StyleSheet, Text } from "react-native";

export default function About() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.appName}>📝 NoteMaker</Text>
      <Text style={styles.version}>Version 1.0.0</Text>
      <Text style={styles.description}>
        NoteMaker is a simple and intuitive note-taking app. Capture your ideas,
        tasks, and important information in one place. Organize your notes easily
        and access them anytime, anywhere. Designed to help you stay productive
        and keep your thoughts organized.
      </Text>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 30,
    paddingVertical: 50,
  },
  appName: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
    textAlign: "center",
  },
  version: {
    fontSize: 14,
    color: "#666",
    marginBottom: 30,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    textAlign: "center",
  },
});
