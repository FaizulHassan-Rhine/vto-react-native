import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View as RNView,
} from "react-native";

import { Text, View } from "@/components/Themed";
import Colors from "@/constants/Colors";
import { useCart } from "@/context/CartContext";
import { getProductById, resolveImageUri } from "@/data/products";
import { useColorScheme } from "@/components/useColorScheme";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const product = useMemo(() => {
    const num = parseInt(String(id), 10);
    if (Number.isNaN(num)) return undefined;
    return getProductById(num);
  }, [id]);

  const [size, setSize] = useState(undefined);

  if (!product) {
    return (
      <View style={[styles.center, { backgroundColor: colors.surface }]}>
        <Text style={styles.missing}>Product not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const mainImage = product.images[0];

  const onTryOn = () => {
    router.push({
      pathname: "/try-on",
      params: { productId: String(product.id) },
    });
  };

  const onAddCart = () => {
    addToCart(product, size);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surface }]}
      contentContainerStyle={styles.content}
    >
      <Image
        source={{ uri: resolveImageUri(mainImage) }}
        style={styles.heroImg}
        resizeMode="contain"
      />

      <View style={[styles.panel, { backgroundColor: colors.background }]}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={[styles.brand, { color: colors.textMuted }]}>
          {product.brand}
        </Text>
        <Text style={styles.price}>{product.specialPrice || product.price}</Text>

        <Text style={[styles.desc, { color: colors.textMuted }]}>
          {product.description}
        </Text>

        <Text style={styles.label}>Size</Text>
        <RNView style={styles.sizes}>
          {product.sizes.map((s) => (
            <Pressable
              key={s}
              onPress={() => setSize(s)}
              style={[
                styles.sizeChip,
                {
                  borderColor: size === s ? "#000" : colors.border,
                  backgroundColor: size === s ? "#000" : colors.background,
                },
              ]}
            >
              <Text
                style={{
                  fontWeight: "700",
                  color: size === s ? "#fff" : colors.text,
                }}
              >
                {s}
              </Text>
            </Pressable>
          ))}
        </RNView>

        <Pressable style={styles.primaryBtn} onPress={onAddCart}>
          <Text style={styles.primaryBtnText}>Add to cart</Text>
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={onTryOn}>
          <Text style={styles.secondaryBtnText}>Try on</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 40 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  missing: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  back: { color: "#2563eb", fontWeight: "600" },
  heroImg: {
    width: "100%",
    height: 360,
    backgroundColor: "#f3f4f6",
  },
  panel: {
    margin: 16,
    padding: 18,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e5e5e5",
  },
  title: { fontSize: 24, fontWeight: "800" },
  brand: { fontSize: 16, marginTop: 6 },
  price: { fontSize: 22, fontWeight: "800", marginTop: 10 },
  desc: { fontSize: 15, lineHeight: 22, marginTop: 14 },
  label: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 18,
    marginBottom: 8,
  },
  sizes: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  sizeChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  primaryBtn: {
    backgroundColor: "#000",
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  primaryBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  secondaryBtn: {
    marginTop: 12,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  secondaryBtnText: { fontWeight: "800", fontSize: 16, color: "#000" },
});
