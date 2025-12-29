import { View, StyleSheet, Image } from "react-native";
import { Button, Text } from "react-native-paper";

import { useNavigation } from "@react-navigation/native";

export default function WellcomeScreen() {
  const navigate = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineLarge" style={styles.title}>
          Wellcome To Fitme
        </Text>
        <Text variant="bodySmall" style={styles.intro}>
          Discover FitMe, All-In-One partner for transforming your health. Start
          tracking your Journy Today.
        </Text>
      </View>
      <View style={styles.buttonsContainer}>
        <Button
          type="contained"
          labelStyle={styles.btnLabel}
          style={styles.btn}
          buttonColor="#f4f4f4"
          textColor="#213448"
          onPress={() => navigate.navigate("signIn")}
        >
          Sign In
        </Button>
        <Button
          type="contained"
          buttonColor="#f4f4f4"
          labelStyle={styles.btnLabel}
          style={styles.btn}
          textColor="#213448"
          onPress={() => navigate.navigate("register")}
        >
          Register
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: "#213448",
  },
  header: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    marginBottom: 20,
    textAlign: "center",
    letterSpacing: 2,
    color: "#f4f4f4",
    fontWeight: "bold",
  },
  intro: {
    padding: 10,
    textAlign: "center",
    color: "#f4f4f4",
  },
  buttonsContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  btnLabel: {
    borderRadius: 10,
    width: 300,
    fontWeight: "bold",
    paddingVertical: 12,
    paddingHorizontal: 20,
    fontSize: 18,
    letterSpacing: 2,
  },
  btn: {
    marginBottom: 15,
  },
});
