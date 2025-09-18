import { Stack } from "expo-router";
import { AccProvider } from "../contexts/accContext";
export default function RootLayout() {
  return (
    <AccProvider>
      <Stack>
        <Stack.Screen name="index" options={{headerShown: false}}/>
        <Stack.Screen name="signup" options={{headerShown: false}}/>
        <Stack.Screen name="tabs" options={{headerShown: false}}/>
      </Stack>
    </AccProvider>
  )
}

