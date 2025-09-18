import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { NoteProvider } from "../../contexts/noteContext";


export default function TabLayout() {
  return (
    <NoteProvider>
        <Tabs screenOptions={{ tabBarActiveTintColor: "#111" }}>
        <Tabs.Screen
            name="notes"
            options={{
            title: 'Notes',
            tabBarIcon: ({ color, size }) => (
                <Ionicons name="book-outline" size={size} color={color} />
            ),
            }}
        />
        <Tabs.Screen
            name="about"
            options={{
            title: "About",
            tabBarIcon: ({ color, size }) => (
                <Ionicons name="information-circle-outline" size={size} color={color} />
            ),
            }}
        />
        <Tabs.Screen
            name="profile"
            options={{
            title: "Profile",
            tabBarIcon: ({ color, size }) => (
                <Ionicons name="person-outline" size={size} color={color} />
            ),
            }}
        />
        </Tabs>
    </NoteProvider>
  );
}
