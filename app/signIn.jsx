import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Text, TextInput, Button } from "react-native-paper";
import { Link } from "@react-navigation/native";

export default function SignInScreen() {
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
          />

          <TextInput
            label="Password"
            mode="outlined"
            secureTextEntry
            style={styles.fullWidthInput}
            activeOutlineColor="#213448"
          />

          <Link style={styles.signUp} screen="register">
            Dosent have one? Sign Up
          </Link>

          <Button
            mode="contained"
            style={styles.button}
            onPress={() => console.log("Register Pressed")}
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
