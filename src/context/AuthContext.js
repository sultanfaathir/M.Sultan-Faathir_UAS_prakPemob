import React, { createContext, useContext, useState, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Simulasi autentikasi lokal (tanpa backend sendiri, sesuai ketentuan UAS).
// User yang "terdaftar" disimpan sementara di memori + AsyncStorage
// supaya sesi login tetap tersimpan walau app ditutup-buka lagi.

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  // Cek sesi tersimpan saat pertama kali app dibuka
  React.useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("@kampusmarket_user");
        if (raw) setUser(JSON.parse(raw));
      } catch (e) {
        // abaikan, anggap belum login
      } finally {
        setIsReady(true);
      }
    })();
  }, []);

  const register = async ({ name, email, password }) => {
    const existingRaw = await AsyncStorage.getItem("@kampusmarket_accounts");
    const accounts = existingRaw ? JSON.parse(existingRaw) : [];

    if (accounts.some((a) => a.email === email)) {
      throw new Error("Email sudah terdaftar. Silakan login.");
    }

    const newAccount = { name, email, password };
    const updated = [...accounts, newAccount];
    await AsyncStorage.setItem("@kampusmarket_accounts", JSON.stringify(updated));

    return login({ email, password });
  };

  const login = async ({ email, password }) => {
    const raw = await AsyncStorage.getItem("@kampusmarket_accounts");
    const accounts = raw ? JSON.parse(raw) : [];

    const found = accounts.find(
      (a) => a.email === email && a.password === password
    );

    if (!found) {
      throw new Error("Email atau password salah, atau akun belum terdaftar.");
    }

    const sessionUser = { name: found.name, email: found.email };
    setUser(sessionUser);
    await AsyncStorage.setItem("@kampusmarket_user", JSON.stringify(sessionUser));
    return sessionUser;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem("@kampusmarket_user");
  };

  const value = useMemo(
    () => ({ user, isReady, login, register, logout }),
    [user, isReady]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
