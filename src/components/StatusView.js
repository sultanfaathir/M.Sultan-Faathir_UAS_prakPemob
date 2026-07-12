import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, FONT } from "../utils/theme";
import AppButton from "./AppButton";

// Komponen reusable untuk menampilkan status jaringan secara jelas:
// sedang memuat / gagal (dengan tombol coba lagi) / kosong.
// Ini memenuhi ketentuan #7 (API) supaya app tidak crash saat gagal fetch.
export default function StatusView({ type = "loading", message, onRetry }) {
  if (type === "loading") {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.text}>{message || "Sedang memuat data..."}</Text>
      </View>
    );
  }

  if (type === "error") {
    return (
      <View style={styles.center}>
        <Ionicons name="cloud-offline-outline" size={40} color={COLORS.danger} />
        <Text style={styles.text}>{message || "Gagal memuat data."}</Text>
        {onRetry ? (
          <AppButton title="Coba Lagi" onPress={onRetry} style={{ marginTop: SPACING.md, paddingHorizontal: SPACING.lg }} />
        ) : null}
      </View>
    );
  }

  // empty
  return (
    <View style={styles.center}>
      <Ionicons name="search-outline" size={40} color={COLORS.textMuted} />
      <Text style={styles.text}>{message || "Tidak ada data ditemukan."}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xl * 2,
    paddingHorizontal: SPACING.lg,
  },
  text: {
    marginTop: SPACING.sm,
    fontSize: FONT.base,
    color: COLORS.textMuted,
    textAlign: "center",
  },
});
