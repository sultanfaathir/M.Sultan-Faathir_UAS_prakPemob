import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../components/ProductCard";
import StatusView from "../components/StatusView";
import { useCart } from "../context/CartContext";
import { COLORS, SPACING, FONT } from "../utils/theme";

export default function CartScreen({ navigation }) {
  const { items, toggleItem, isInCart } = useCart();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist Saya</Text>
        <Text style={styles.subtitle}>{items.length} barang disimpan</Text>
      </View>

      {items.length === 0 ? (
        <StatusView type="empty" message="Wishlist kamu masih kosong. Yuk cari barang di Home!" />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
  header: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.md, paddingBottom: SPACING.sm },
  title: { fontSize: FONT.xl, fontWeight: "700", color: COLORS.text },
  subtitle: { fontSize: FONT.base, color: COLORS.textMuted, marginTop: 2 },
  row: { justifyContent: "space-between", paddingHorizontal: SPACING.lg },
  listContent: { paddingBottom: SPACING.xl },
});
