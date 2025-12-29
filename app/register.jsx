import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Text, TextInput, Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { Link } from "@react-navigation/native";

export default function RegisterScreen() {
  const navigate = useNavigation();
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
          />

          {/* Row for First and Last Name */}
          <View style={styles.formRow}>
            <TextInput
              label="First Name"
              mode="outlined"
              style={styles.rowInput}
              activeOutlineColor="#213448"
            />
            <TextInput
              label="Last Name"
              mode="outlined"
              style={styles.rowInput}
              activeOutlineColor="#213448"
            />
          </View>

          <TextInput
            label="Password"
            mode="outlined"
            secureTextEntry
            style={styles.fullWidthInput}
            activeOutlineColor="#213448"
          />

          <TextInput
            label="Re-enter Password"
            mode="outlined"
            secureTextEntry
            style={styles.fullWidthInput}
            activeOutlineColor="#213448"
          />

          {/* Row for Weight tracking - Perfect for FitMe! */}
          <View style={styles.formRow}>
            <TextInput
              label="Weight (kg)"
              mode="outlined"
              keyboardType="numeric"
              style={styles.rowInput}
              activeOutlineColor="#213448"
            />
            <TextInput
              label="Target (kg)"
              mode="outlined"
              keyboardType="numeric"
              style={styles.rowInput}
              activeOutlineColor="#213448"
            />
          </View>

          <Link style={styles.signIn} screen="signIn">
            Allredy have Account? Sign In
          </Link>

          <Button
            mode="contained"
            style={styles.button}
            onPress={() => console.log("Register Pressed")}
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
  formRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 10, // Modern way to add space between row items
  },
  fullWidthInput: {
    marginBottom: 10,
    height: 60,
    fontSize: 16,
  },
  rowInput: {
    flex: 1, // Both take equal width in the row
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
