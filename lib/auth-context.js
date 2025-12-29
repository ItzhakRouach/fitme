import { createContext, useContext, useEffect, useState } from "react";
import { ID, Models } from "react-native-appwrite";
import { account } from "./appwrite";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      const session = await account.get();
      setUser(session);
    } catch (err) {
      console.log(err);
      setUser(null);
    } finally {
      setIsLoadingUser(false);
    }
  };

  // function handle sign up users with passowrd and email
  const signUp = async (email, password, fullName, weight, targetWeight) => {
    try {
      // create the account
      await account.create(ID.unique(), email, password);
      // sign in the account after created
      await signIn(email, password);
      return null;
    } catch (err) {
      console.log(err);
      return err || "An error occurred during signUp";
    }
  };

  // function handle sign in users with their password and email
  const signIn = async (email, password) => {
    try {
      await account.createEmailPasswordSession(email, password);
      const session = await account.get();
      setUser(session);
      return null;
    } catch (err) {
      console.log(err);
    }
  };

  // function that let user to sigh out
  const signOut = async () => {
    try {
      await account.deleteSession("current");
      setUser(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AuthContext.Provider
      value={{ isLoadingUser, user, signIn, signOut, signUp }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be inside of the AuthProvider");
  }
  return context;
}
