import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { COLORS, SPACING, FONT, RADIUS } from "../utils/theme";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { items } = useCart();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Profil</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color={COLORS.white} />
        </View>
        <Text style={styles.name}>{user?.name || "Mahasiswa"}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{items.length}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <AppButton title="Keluar" variant="danger" onPress={logout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.md, paddingBottom: SPACING.sm },
  title: { fontSize: FONT.xl, fontWeight: "700", color: COLORS.text },
  card: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  name: { fontSize: FONT.lg, fontWeight: "700", color: COLORS.text },
  email: { fontSize: FONT.base, color: COLORS.textMuted, marginTop: 2 },
  statsRow: { flexDirection: "row", marginHorizontal: SPACING.lg, marginTop: SPACING.md, gap: SPACING.md },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    paddingVertical: SPACING.md,
  },
  statNumber: { fontSize: FONT.xl, fontWeight: "700", color: COLORS.primary },
  statLabel: { fontSize: FONT.sm, color: COLORS.textMuted, marginTop: 2 },
  footer: { marginTop: "auto", padding: SPACING.lg },
});
