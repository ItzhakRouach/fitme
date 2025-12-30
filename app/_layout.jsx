import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { PaperProvider, Portal } from "react-native-paper";
import { en, registerTranslation } from "react-native-paper-dates";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "../lib/auth-context";

registerTranslation("en", en);

function RouteGuard({ children }) {
  const router = useRouter();
  const { user, isLoadingUser, profile } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (isLoadingUser) return;

    const inAuthGroup = segments[0] === "(auth)";
    if (!user) {
      if (!inAuthGroup) {
        router.replace("/(auth)/onboarding");
      }
    } else if (user && !profile) {
      if (segments[1] !== "setupProfile") {
        router.replace("/(auth)/setupProfile");
      }
    } else if (user && inAuthGroup && profile) {
      router.replace("/(tabs)");
    }
  }, [user, segments, isLoadingUser, profile]);
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <PaperProvider>
        <SafeAreaProvider>
          <Portal.Host>
            <RouteGuard>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              </Stack>
            </RouteGuard>
          </Portal.Host>
        </SafeAreaProvider>
      </PaperProvider>
    </AuthProvider>
  );
}
