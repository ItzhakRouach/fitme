import { Account, Client, Databases } from "react-native-appwrite";

// create appwrite client , connected to the project

export const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID)
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM);

export const account = new Account(client);
export const databases = new Databases(client);

export const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DB;
export const PROFILE_TABLE = process.env.EXPO_PUBLIC_PROFILE_TABLE_ID;
export const WEIGHTS_TABLE = process.env.EXPO_PUBLIC_WEIGHTS_TRACKER_TABLE_ID;
