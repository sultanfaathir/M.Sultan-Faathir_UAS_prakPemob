import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import StatusView from "../components/StatusView";
import AppButton from "../components/AppButton";
import { fetchProductById } from "../api/products";
import { useCart } from "../context/CartContext";
import { COLORS, SPACING, FONT, RADIUS, formatIDR, formatCategoryLabel } from "../utils/theme";

const { width } = Dimensions.get("window");

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const { toggleItem, isInCart } = useCart();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [errorMsg, setErrorMsg] = useState("");

  const load = async () => {
    setStatus("loading");
    try {
      const data = await fetchProductById(productId);
      setProduct(data);
      setStatus("success");
    } catch (e) {
      setErrorMsg(e.message || "Gagal memuat detail produk.");
      setStatus("error");
    }
  };

  useEffect(() => {
    load();
  }, [productId]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle} numberOfLines={1}>
          Detail Produk
        </Text>
        {product ? (
          <TouchableOpacity onPress={() => toggleItem(product)} style={styles.iconBtn}>
            <Ionicons
              name={isInCart(productId) ? "heart" : "heart-outline"}
              size={22}
              color={isInCart(productId) ? COLORS.danger : COLORS.text}
            />
          </TouchableOpacity>
        ) : (
          <View style={styles.iconBtn} />
        )}
      </View>

      {status === "loading" && <StatusView type="loading" message="Memuat detail produk..." />}
      {status === "error" && <StatusView type="error" message={errorMsg} onRetry={load} />}

      {status === "success" && product && (
        <ScrollView contentContainerStyle={styles.scroll}>
          <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />

          <View style={styles.body}>
            <Text style={styles.category}>{formatCategoryLabel(product.category)}</Text>
            <Text style={styles.title}>{product.title}</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={16} color="#F59E0B" />
              <Text style={styles.ratingText}>
                {product.rating} • Stok: {product.stock}
              </Text>
            </View>

            <Text style={styles.price}>{formatIDR(product.price)}</Text>

            <Text style={styles.sectionTitle}>Deskripsi</Text>
            <Text style={styles.description}>{product.description}</Text>

            {product.brand ? (
              <>
                <Text style={styles.sectionTitle}>Merek</Text>
                <Text style={styles.description}>{product.brand}</Text>
              </>
            ) : null}
          </View>
        </ScrollView>
      )}

      {status === "success" && product && (
        <View style={styles.footer}>
          <AppButton
            title={isInCart(productId) ? "Hapus dari Wishlist" : "Tambah ke Wishlist"}
            variant={isInCart(productId) ? "danger" : "primary"}
            onPress={() => toggleItem(product)}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  iconBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  topBarTitle: { fontSize: FONT.md, fontWeight: "600", color: COLORS.text },
  scroll: { paddingBottom: SPACING.xl * 2 },
  image: { width, aspectRatio: 1.1, backgroundColor: "#F1F2F6" },
  body: { padding: SPACING.lg },
  category: { color: COLORS.primary, fontSize: FONT.base, textTransform: "capitalize", fontWeight: "600" },
  title: { fontSize: FONT.xl, fontWeight: "700", color: COLORS.text, marginTop: SPACING.xs },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: SPACING.sm, gap: 4 },
  ratingText: { color: COLORS.textMuted, fontSize: FONT.base, marginLeft: 4 },
  price: { fontSize: FONT.xxl, fontWeight: "700", color: COLORS.text, marginTop: SPACING.md },
  sectionTitle: { fontSize: FONT.md, fontWeight: "700", color: COLORS.text, marginTop: SPACING.lg, marginBottom: SPACING.xs },
  description: { fontSize: FONT.base, color: COLORS.textMuted, lineHeight: 20 },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
});
