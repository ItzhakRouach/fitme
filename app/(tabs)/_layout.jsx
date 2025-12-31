import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "transparant" },
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: "transparant",
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          marginBottom: 10,
        },
        tabBarActiveTintColor: "#4a95e4ff",
        tabBarInactiveTintColor: "#666666",
        tabBarLabelStyle: {
          marginTop: 4,
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="user" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="tracker"
        options={{
          title: "Add Track",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Feather name="plus" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons
              name="format-list-bulleted"
              size={24}
              color="black"
            />
          ),
        }}
      />
    </Tabs>
  );
}

//
