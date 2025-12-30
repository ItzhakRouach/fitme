import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { ID } from "react-native-appwrite";
import { Button, Text, TextInput, useTheme } from "react-native-paper";
import { DATABASE_ID, databases, WEIGHTS_TABLE } from "../../lib/appwrite";
import { useAuth } from "../../lib/auth-context";

export default function TarckerScreen() {
  const { user } = useAuth();
  const [weight, setWeight] = useState(null);
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const theme = useTheme();

  const showPicker = () => {
    setShow(!show);
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === "ios");
    setDate(currentDate);
  };

  const addTrack = async () => {
    if (!user) return;
    if (!weight || !date) {
      setError("Fill in all fields");
    }
    setError(null);
    try {
      await databases.createDocument(DATABASE_ID, WEIGHTS_TABLE, ID.unique(), {
        user_id: user.$id,
        new_weight: parseFloat(weight),
        recorded_at: date.toISOString(),
      });
      setMessage("Saved Successfully");
    } catch (err) {
      console.log(err);
    } finally {
      resetValues();
      setTimeout(() => {
        setMessage(null);
      }, 10000);
    }
  };

  const resetValues = () => {
    setShow(false);
    setWeight(null);
    setDate(new Date());
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineLarge" style={styles.title}>
          Track Your Weight
        </Text>
      </View>
      <View style={styles.trackContent}>
        <TextInput
          label="weight"
          mode="outlined"
          keyboardType="decimal-numeric"
          value={weight}
          onChangeText={setWeight}
          style={styles.input}
        />
        <TextInput
          label="Selected Date"
          value={date.toLocaleDateString()} // Display the selected date
          right={<TextInput.Icon icon="calendar" onPress={showPicker} />}
          onPress={() => showPicker()}
          editable={false}
          mode="outlined"
          style={styles.input}
        />
        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            mode="date"
            value={date}
            is24Hour={false}
            display="spinner"
            onChange={onChange}
          />
        )}
      </View>
      {error && (
        <Text
          style={{
            color: theme.colors.sucssess,
            textAlign: "center",
            fontSize: 18,
          }}
        >
          {error}
        </Text>
      )}
      {message && (
        <Text style={{ color: "#4caf50", textAlign: "center", fontSize: 18 }}>
          {message}
        </Text>
      )}
      <Button
        style={styles.btn}
        mode="contained"
        labelStyle={{
          fontWeight: "bold",
          fontSize: 18,
          letterSpacing: 1.2,
          fontStyle: "italic",
        }}
        contentStyle={{
          paddingVertical: 2,
        }}
        onPress={() => addTrack()}
      >
        Add
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
  },
  header: {
    marginTop: 200,
  },
  title: {
    textAlign: "center",
  },
  trackContent: {
    marginTop: 50,
  },
  input: {
    marginBottom: 20,
  },
  btn: {
    elevation: 4,
    borderRadius: 15,
    marginVertical: 10,
  },
});
