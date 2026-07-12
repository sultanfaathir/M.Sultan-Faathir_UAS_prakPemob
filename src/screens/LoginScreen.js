import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputField from "../components/InputField";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/validate";
import { COLORS, SPACING, FONT } from "../utils/theme";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleLogin = async () => {
    const validationErrors = validateLogin({ email, password });
    setErrors(validationErrors);
    setFormError("");

    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      // Navigasi ditangani otomatis oleh RootNavigator saat state user berubah
    } catch (e) {
      setFormError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.logo}>🛍️ KampusMarket</Text>
            <Text style={styles.subtitle}>Jual-beli barang bekas antar mahasiswa</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.title}>Masuk</Text>

            <InputField
              label="Email"
              placeholder="nama@kampus.ac.id"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              error={errors.email}
              icon="mail-outline"
            />
            <InputField
              label="Password"
              placeholder="Minimal 6 karakter"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              error={errors.password}
              icon="lock-closed-outline"
            />

            {formError ? <Text style={styles.formError}>{formError}</Text> : null}

            <AppButton title="Masuk" onPress={handleLogin} loading={loading} style={{ marginTop: SPACING.sm }} />

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Belum punya akun? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.link}>Daftar di sini</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, padding: SPACING.lg, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: SPACING.xl },
  logo: { fontSize: FONT.xxl, fontWeight: "700", color: COLORS.primary },
  subtitle: { fontSize: FONT.base, color: COLORS.textMuted, marginTop: SPACING.xs, textAlign: "center" },
  form: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: { fontSize: FONT.xl, fontWeight: "700", color: COLORS.text, marginBottom: SPACING.md },
  formError: { color: COLORS.danger, marginBottom: SPACING.sm, fontSize: FONT.base },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: SPACING.lg },
  footerText: { color: COLORS.textMuted, fontSize: FONT.base },
  link: { color: COLORS.primary, fontWeight: "600", fontSize: FONT.base },
});
