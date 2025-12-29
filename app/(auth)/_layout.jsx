import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      {/* Welcome screen has no header for a clean 'hero' look */}
      <Stack.Screen name="wellcome" options={{ headerShown: false }} />
      {/* Login and Register screens */}
      <Stack.Screen name="signIn" options={{ title: "Login" }} />
      <Stack.Screen name="register" options={{ title: "Register" }} />
    </Stack>
  );
}
