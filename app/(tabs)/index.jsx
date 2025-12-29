import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Wellcome to Fitme</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
