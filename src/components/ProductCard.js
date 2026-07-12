import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS, FONT, formatIDR, formatCategoryLabel } from "../utils/theme";

const { width } = Dimensions.get("window");
// 2 kolom dengan jarak antar kartu -> otomatis menyesuaikan lebar layar (flexbox + %)
const CARD_WIDTH = (width - SPACING.md * 3) / 2;

// Komponen kartu produk reusable #3
// Dipakai berulang di FlatList HomeScreen dan CartScreen.
export default function ProductCard({ product, onPress, onToggleWishlist, isWishlisted }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
        {onToggleWishlist ? (
          <TouchableOpacity style={styles.heartBtn} onPress={onToggleWishlist}>
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={18}
              color={isWishlisted ? COLORS.danger : COLORS.textMuted}
            />
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={styles.category} numberOfLines={1}>
          {formatCategoryLabel(product.category)}
        </Text>
        <View style={styles.footerRow}>
          <Text style={styles.price}>{formatIDR(product.price)}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color={COLORS.secondary} />
            <Text style={styles.rating}>{product.rating?.toFixed?.(1) ?? product.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageWrapper: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#F1F2F6",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  heartBtn: {
    position: "absolute",
    top: SPACING.xs,
    right: SPACING.xs,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.full,
    padding: 6,
  },
  info: {
    padding: SPACING.sm,
  },
  title: {
    fontSize: FONT.base,
    fontWeight: "600",
    color: COLORS.text,
  },
  category: {
    fontSize: FONT.sm,
    color: COLORS.textMuted,
    marginTop: 2,
    textTransform: "capitalize",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.xs,
  },
  price: {
    fontSize: FONT.md,
    fontWeight: "700",
    color: COLORS.primary,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  rating: {
    fontSize: FONT.sm,
    color: COLORS.textMuted,
    marginLeft: 2,
  },
});
