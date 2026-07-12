import React, { useEffect, useState, useMemo, useCallback } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputField from "../components/InputField";
import ProductCard from "../components/ProductCard";
import CategoryPill from "../components/CategoryPill";
import StatusView from "../components/StatusView";
import { fetchProducts, fetchCategories } from "../api/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { COLORS, SPACING, FONT, formatCategoryLabel } from "../utils/theme";

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { toggleItem, isInCart } = useCart();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const loadData = useCallback(async () => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const [productList, categoryList] = await Promise.all([
        fetchProducts({ limit: 0 }),
        fetchCategories(),
      ]);
      setProducts(productList);
      const uniqueCategories = Array.from(new Set(categoryList));
      setCategories(["Semua", ...uniqueCategories]);
      setStatus("success");
    } catch (e) {
      setErrorMsg(e.message || "Terjadi kesalahan jaringan.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (activeCategory && activeCategory !== "Semua") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand?.toLowerCase?.().includes(q)
      );
    }

    return result;
  }, [products, search, activeCategory]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.greeting}>Halo, {user?.name?.split(" ")[0] || "Mahasiswa"} 👋</Text>
          <Text style={styles.title}>Cari barang bekas kampus</Text>
        </View>
      </View>

      <View style={styles.searchWrapper}>
        <InputField
          placeholder="Cari produk, kategori, atau merek..."
          value={search}
          onChangeText={setSearch}
          icon="search-outline"
        />
      </View>

      {status === "success" && categories.length > 0 ? (
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item, index) => `${item}-${index}`}
          showsHorizontalScrollIndicator={false}
          style={styles.categoryListWrapper}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <CategoryPill
              label={item === "Semua" ? item : formatCategoryLabel(item)}
              active={activeCategory === item}
              onPress={() => setActiveCategory(item)}
            />
          )}
        />
      ) : null}

      {status === "loading" && <StatusView type="loading" message="Memuat produk dari server..." />}

      {status === "error" && (
        <StatusView type="error" message={errorMsg} onRetry={loadData} />
      )}

      {status === "success" && filteredProducts.length === 0 && (
        <StatusView type="empty" message="Produk tidak ditemukan. Coba kata kunci lain." />
      )}

      {status === "success" && filteredProducts.length > 0 && (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
              onToggleWishlist={() => toggleItem(item)}
              isWishlisted={isInCart(item.id)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  headerRow: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  greeting: { fontSize: FONT.base, color: COLORS.textMuted },
  title: { fontSize: FONT.xl, fontWeight: "700", color: COLORS.text, marginTop: 2 },
  searchWrapper: { paddingHorizontal: SPACING.lg, marginTop: SPACING.sm },
  categoryListWrapper: {
    height: 56,
    marginTop: SPACING.sm,
  },
  categoryList: {
    paddingHorizontal: SPACING.lg,
    alignItems: "center",
  },
  row: { justifyContent: "space-between", paddingHorizontal: SPACING.lg },
  listContent: { paddingBottom: SPACING.xl },
});