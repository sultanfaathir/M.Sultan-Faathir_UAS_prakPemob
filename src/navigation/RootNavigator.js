import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { View, ActivityIndicator } from "react-native";
import AuthNavigator from "./AuthNavigator";
import MainTabNavigator from "./MainTabNavigator";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../utils/theme";

// Titik pusat proteksi navigasi: jika belum login -> AuthNavigator,
// jika sudah login -> MainTabNavigator. Ini memenuhi ketentuan
// "Pengguna wajib login dulu sebelum bisa mengakses menu utama."
export default function RootNavigator() {
  const { user, isReady } = useAuth();

  if (!isReady) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
