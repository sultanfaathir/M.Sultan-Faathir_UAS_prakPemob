import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS } from "../utils/theme";

export default function CategoryPill({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.pill, active && styles.pillActive]}
      activeOpacity={0.8}
    >
      <Text
        style={[styles.text, active && styles.textActive]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.sm,
    flexShrink: 0,
    alignSelf: "flex-start",
  },
  pillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  text: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.text,
  },
  textActive: {
    color: COLORS.white,
    fontWeight: "600",
  },
});