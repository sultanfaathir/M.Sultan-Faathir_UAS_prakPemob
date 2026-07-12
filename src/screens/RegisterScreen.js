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
import { Ionicons } from "@expo/vector-icons";
import InputField from "../components/InputField";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";
import { validateRegister } from "../utils/validate";
import { COLORS, SPACING, FONT } from "../utils/theme";

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleRegister = async () => {
    const validationErrors = validateRegister({ name, email, password, confirmPassword });
    setErrors(validationErrors);
    setFormError("");

    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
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
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={COLORS.text} />
          </TouchableOpacity>

          <View style={styles.form}>
            <Text style={styles.title}>Buat Akun</Text>
            <Text style={styles.subtitle}>Daftar untuk mulai jual-beli di KampusMarket</Text>

            <InputField
              label="Nama Lengkap"
              placeholder="Nama kamu"
              value={name}
              onChangeText={setName}
              error={errors.name}
              icon="person-outline"
              autoCapitalize="words"
            />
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
            <InputField
              label="Konfirmasi Password"
              placeholder="Ulangi password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              error={errors.confirmPassword}
              icon="lock-closed-outline"
            />

            {formError ? <Text style={styles.formError}>{formError}</Text> : null}

            <AppButton title="Daftar" onPress={handleRegister} loading={loading} style={{ marginTop: SPACING.sm }} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, padding: SPACING.lg },
  backBtn: { marginBottom: SPACING.md },
  form: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: { fontSize: FONT.xl, fontWeight: "700", color: COLORS.text },
  subtitle: { fontSize: FONT.base, color: COLORS.textMuted, marginTop: SPACING.xs, marginBottom: SPACING.md },
  formError: { color: COLORS.danger, marginBottom: SPACING.sm, fontSize: FONT.base },
});
