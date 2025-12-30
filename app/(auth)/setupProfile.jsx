import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { ID } from "react-native-appwrite";
import {
  Button,
  ProgressBar,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import { DatePickerInput } from "react-native-paper-dates";
import { DATABASE_ID, databases, PROFILE_TABLE } from "../../lib/appwrite";
import { useAuth } from "../../lib/auth-context";

export default function SetupProfileScreen() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    full_name: "",
    age: "",
    birth_date: "",
    weight: 0,
    targetWeight: 0,
  });
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [date, setDate] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user, fetchUserProfile } = useAuth();

  const theme = useTheme();
  const styles = makeStyles(theme);
  const handleStepOne = () => {
    if (!lastName || !firstName) {
      setError("Must fill all the fields!");
      return;
    }
    setError(null);
    const fullName = firstName + " " + lastName;
    setFormData((prev) => ({
      ...prev,
      full_name: fullName,
    }));
    setStep((prev) => prev + 1);
  };

  const handleStepTwo = () => {
    if (!date || !formData.age) {
      setError("Must fill all the fields!");
      return;
    }
    setError(null);
    setStep((prev) => prev + 1);
  };

  const handleStepThree = async () => {
    if (!formData.weight || !formData.targetWeight) {
      setError("Must fill all the fields!");
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      await databases.createDocument(DATABASE_ID, PROFILE_TABLE, ID.unique(), {
        user_id: user.$id,
        full_name: formData.full_name,
        age: parseInt(formData.age),
        birth_date: formData.birth_date,
        initial_weight: parseFloat(formData.weight),
        target_weight: parseFloat(formData.targetWeight),
      });
      await fetchUserProfile(user);
    } catch (err) {
      console.log(err);
      setError("Error Happend. Please Try again in 3 seconds.");
      setTimeout(() => {
        setIsLoading(false);
        setError(null);
      }, 3000);
    }
  };

  const handlePrevBtn = () => {
    if (step === 1) {
      return;
    }
    setStep((prev) => prev - 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          theme={{ colors: { primary: "green" } }}
          variant="displaySmall"
          style={styles.title}
        >
          Setup Profile
        </Text>
      </View>
      <ProgressBar
        style={styles.progress}
        progress={step / 3}
        color={theme.colors.primary}
      />
      {/* Setup the 3 pages in one Screen*/}
      {step === 1 && (
        <View style={styles.stepContainer}>
          <Text style={{ textAlign: "center" }} variant="titleMedium">
            Start your journy by Filling the fields below
          </Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              mode="outlined"
              label="First Name"
              value={firstName}
              onChangeText={setFirstName}
            />
            <TextInput
              style={styles.input}
              mode="outlined"
              label="Last Name"
              value={lastName}
              onChangeText={setLastName}
            />
          </View>
          {error && (
            <Text
              style={{
                color: theme.colors.error,
                textAlign: "center",
                fontSize: 16,
                marginTop: 10,
              }}
            >
              {error}
            </Text>
          )}
        </View>
      )}
      {step === 2 && (
        <View style={styles.stepContainer}>
          <Text style={{ textAlign: "center" }} variant="titleMedium">
            Start your journy by Filling the fields below
          </Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              mode="outlined"
              label="Age"
              value={formData.age}
              keyboardType="numeric"
              onChangeText={(val) =>
                setFormData((prev) => ({
                  ...prev,
                  age: val,
                }))
              }
            />
            <DatePickerInput
              locale="en"
              label="Birthdate"
              value={date}
              onChange={(d) => {
                setDate(d);
                if (d) {
                  setFormData((prev) => ({
                    ...prev,
                    birth_date: d.toISOString(),
                  }));
                }
              }}
              inputMode="start"
              animationType="fade"
              presentationStyle="pageSheet"
              mode="outlined"
              style={{ marginTop: 40 }}
            />
          </View>
          {error && (
            <Text
              style={{
                color: theme.colors.error,
                textAlign: "center",
                fontSize: 16,
                marginTop: 10,
              }}
            >
              {error}
            </Text>
          )}
        </View>
      )}
      {step === 3 && (
        <View style={styles.stepContainer}>
          <Text style={{ textAlign: "center" }} variant="titleMedium">
            Start your journy by Filling the fields below
          </Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              mode="outlined"
              label="Starting Weight"
              keyboardType="decimal-pad"
              value={formData.weight}
              onChangeText={(val) =>
                setFormData((prev) => ({
                  ...prev,
                  weight: val,
                }))
              }
            />
            <TextInput
              style={styles.input}
              mode="outlined"
              label="Target Weight"
              value={formData.targetWeight}
              keyboardType="decimal-pad"
              onChangeText={(val) =>
                setFormData((prev) => ({
                  ...prev,
                  targetWeight: val,
                }))
              }
            />
          </View>
          {error && (
            <Text
              style={{
                color: theme.colors.error,
                textAlign: "center",
                fontSize: 16,
                marginTop: 10,
              }}
            >
              {error}
            </Text>
          )}
        </View>
      )}
      <View style={step === 2 ? styles.btnContainerDate : styles.btnContainer}>
        <Button
          mode="contained"
          style={styles.backBtn}
          onPress={() => handlePrevBtn()}
        >
          Back
        </Button>
        <Button
          onPress={() =>
            step === 1
              ? handleStepOne()
              : step === 2
              ? handleStepTwo()
              : handleStepThree()
          }
          mode="contained"
          style={[styles.btn, isLoading && { opacity: 0.6 }]}
          loading={isLoading}
          disabled={isLoading}
        >
          {step !== 3 ? "Next" : isLoading ? "Retrying in 3s..." : "Finish"}
        </Button>
      </View>
    </View>
  );
}

const makeStyles = ({ colors }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: colors.background,
    },
    header: {
      width: "100%",
    },
    title: {
      textAlign: "center",
      marginTop: 50,
      letterSpacing: 2,
    },
    progress: {
      marginTop: 20,
    },
    stepContainer: {
      marginTop: 20,
    },
    inputContainer: {
      marginTop: 40,
    },
    input: {
      marginBottom: 15,
      fontSize: 20,
    },

    btn: {
      alignSelf: "flex-end",
    },
    backBtn: {
      alignSelf: "flex-start",
    },
    btnContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 20,
    },
    btnContainerDate: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 80,
    },
  });
