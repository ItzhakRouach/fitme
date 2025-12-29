import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Text, TextInput, Button, useTheme } from "react-native-paper";
import { Link } from "@react-navigation/native";
import { useAuth } from "../../lib/auth-context";
import { useState } from "react";

export default function RegisterScreen() {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [rePasswordInput, setRePasswordInput] = useState("");
  const [error, setError] = useState(null);
  const { signUp } = useAuth();
  const theme = useTheme();

  const handleSignUp = async () => {
    if (!emailInput || !passwordInput || !rePasswordInput) {
      setError("Must fill all the fields!");
      return;
    }
    if (passwordInput !== rePasswordInput) {
      setError("Passwords Must be the same");
      return;
    }
    if (passwordInput.length < 6) {
      setError("Password must be at least 6 character long.");
      return;
    }
    setError(null);
    try {
      await signUp(emailInput, passwordInput);
    } catch (err) {
      setError(err);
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
          Register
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

          <TextInput
            label="Re-enter Password"
            mode="outlined"
            secureTextEntry
            style={styles.fullWidthInput}
            activeOutlineColor="#213448"
            onChangeText={setRePasswordInput}
          />

          {error && (
            <Text
              style={{
                color: theme.colors.error,
                textAlign: "center",
                fontSize: 18,
              }}
            >
              {error}
            </Text>
          )}

          <Link style={styles.signIn} screen="signIn">
            Allredy have Account? Sign In
          </Link>

          <Button
            mode="contained"
            style={styles.button}
            onPress={() => handleSignUp()}
          >
            Create Account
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
  signIn: {
    marginTop: 10,
  },
});
