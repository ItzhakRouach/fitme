import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Text, TextInput, Button, useTheme } from "react-native-paper";
import { Link } from "@react-navigation/native";
import { useState } from "react";
import { useAuth } from "../../lib/auth-context";

export default function SignInScreen() {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState(null);
  const { signIn } = useAuth();
  const theme = useTheme();

  const handleSignIn = async () => {
    if (!emailInput || !passwordInput) {
      setError("Please fill in both fields!");
      return;
    }
    if (passwordInput.length < 6) {
      setError("Password must be at least 6 character long");
      return;
    }
    setError(null);

    try {
      await signIn(emailInput, passwordInput);
    } catch (err) {
      setError("Error occurae can not sign in");
      console.log(err);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text variant="displaySmall" style={styles.header}>
          Login
        </Text>

        <View style={styles.form}>
          <TextInput
            label="Email"
            mode="outlined"
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.fullWidthInput}
            activeOutlineColor="#213448"
            onChangeText={setEmailInput}
          />

          <TextInput
            label="Password"
            mode="outlined"
            secureTextEntry
            style={styles.fullWidthInput}
            activeOutlineColor="#213448"
            onChangeText={setPasswordInput}
          />
          {error && (
            <Text
              style={{
                color: theme.colors.error,
                textAlign: "center",
                fontSize: 16,
              }}
            >
              {error}
            </Text>
          )}

          <Link style={styles.signUp} screen="register">
            Dosent have one? Sign Up
          </Link>

          <Button
            mode="contained"
            style={styles.button}
            onPress={() => handleSignIn()}
          >
            Sign In
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  header: {
    textAlign: "center",
    marginTop: 80,
    letterSpacing: 1.5,
    fontWeight: "bold",
    color: "#213448",
  },
  form: {
    padding: 20,
  },
  fullWidthInput: {
    marginBottom: 10,
    height: 60,
    fontSize: 16,
  },
  button: {
    marginTop: 20,
    paddingVertical: 5,
    backgroundColor: "#213448",
  },
  signUp: {
    marginTop: 10,
  },
});
