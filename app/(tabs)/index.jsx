import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Query } from "react-native-appwrite";
import { Avatar, Button, Text } from "react-native-paper";
import { DATABASE_ID, databases, PROFILE_TABLE } from "../../lib/appwrite";
import { useAuth } from "../../lib/auth-context";

export default function Profile() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserProfileInfo = async () => {
    if (!user) return;
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        PROFILE_TABLE,
        [Query.equal("user_id", user.$id)]
      );
      if (response.documents.length > 0) {
        setProfile(response.documents[0]);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfileInfo();
  }, [user]);

  const formatDate = (isoString) => {
    if (!isoString) return "N/A";
    const [year, month, day] = isoString.split("T")[0].split("-");
    return `${day}/${month}/${year.slice(-2)}`;
  };

  const shortenName = (name) => {
    if (!name) return "??";
    const names = name.split(" ");
    const first = names[0]?.slice(0, 1) || "";
    const last = names[1]?.slice(0, 1) || "";
    return (first + last).toUpperCase();
  };

  const AvatarName = () => (
    <Avatar.Text size={100} label={shortenName(profile?.full_name)} />
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <Text style={styles.loadingText}>Loading Profile...</Text>
      ) : (
        <>
          <View style={styles.header}>
            <Avatar.Text size={100} label={shortenName(profile?.full_name)} />
            <Text variant="headlineMedium" style={styles.userName}>
              {profile?.full_name}
            </Text>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.infoSection}>
              <ProfileRow label="Email" value={user?.email} />
              <ProfileRow label="Age" value={profile?.age} />
              <ProfileRow
                label="Birthdate"
                value={formatDate(profile?.birth_date)}
              />
              <ProfileRow
                label="Current Weight"
                value={`${profile?.initial_weight} kg`}
              />
              <ProfileRow
                label="Target Weight"
                value={`${profile?.target_weight} kg`}
              />
            </View>

            <Button
              mode="outlined"
              onPress={signOut}
              style={styles.logoutBtn}
              textColor="red"
            >
              Log Out
            </Button>
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f4f4",
  },
  header: {
    alignItems: "center",
    marginTop: 100,
    marginBottom: 30,
  },
  userName: {
    marginTop: 15,
    fontWeight: "bold",
  },
  infoSection: {
    backgroundColor: "#eae5e5ff",
    borderRadius: 15,
    padding: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    color: "#666",
  },
  value: {
    fontWeight: "600",
  },
  logoutBtn: {
    marginTop: 30,
    borderColor: "red",
  },
});
const ProfileRow = ({ label, value }) => (
  <View style={styles.row}>
    <Text variant="labelLarge" style={styles.label}>
      {label}:
    </Text>
    <Text variant="bodyLarge" style={styles.value}>
      {value || "N/A"}
    </Text>
  </View>
);
