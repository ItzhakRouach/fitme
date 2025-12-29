import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Wellcome to Fitme</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});
