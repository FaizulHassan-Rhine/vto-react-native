import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View as RNView,
} from "react-native";

import { Text, View } from "@/components/Themed";
import Colors from "@/constants/Colors";
import { CATEGORIES, getActiveProducts, resolveImageUri } from "@/data/products";
import { useColorScheme } from "@/components/useColorScheme";

const POPULAR = ["T-Shirts", "Dresses", "Jeans", "Jackets"];

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [searchQuery, setSearchQuery] = useState("");
  const products = getActiveProducts();
  const trending = products.slice(0, 8);

  const goBrowse = (params) => {
    const q = new URLSearchParams(params).toString();
    router.push(`/(tabs)/browse${q ? `?${q}` : ""}`);
  };

  const onSearch = () => {
    if (searchQuery.trim()) {
      goBrowse({ search: searchQuery.trim() });
    }
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.surface }]}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={[styles.hero, { backgroundColor: colors.background }]}>
        <Text style={styles.heroTitle}>Discover Your Style</Text>
        <Text style={[styles.heroSub, { color: colors.textMuted }]}>
          Find your perfect look with try-on
        </Text>

        <RNView
          style={[
            styles.searchRow,
            { backgroundColor: colors.background, borderColor: colors.border },
          ]}
        >
          <TextInput
            placeholder="Search for products, brands, and styles..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={onSearch}
            style={[styles.searchInput, { color: colors.text }]}
            returnKeyType="search"
          />
          <Pressable
            onPress={onSearch}
            style={({ pressed }) => [
              styles.searchBtn,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={styles.searchBtnText}>Search</Text>
          </Pressable>
        </RNView>

        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          Shop by Category
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catRow}
        >
          {CATEGORIES.filter((c) => c !== "All").map((cat) => (
            <Pressable
              key={cat}
              onPress={() => goBrowse({ category: cat })}
              style={({ pressed }) => [
                styles.catChip,
                {
                  borderColor: colors.border,
                  backgroundColor: colors.background,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text style={styles.catChipText}>{cat}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Pressable
          onPress={() => router.push("/(tabs)/browse")}
          style={({ pressed }) => [
            styles.outlineBtn,
            { borderColor: "#000", opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Text style={styles.outlineBtnText}>View All →</Text>
        </Pressable>
      </View>

      <View style={[styles.block, { backgroundColor: colors.background }]}>
        <Text style={styles.blockTitle}>Experience Try-On</Text>
        <Text style={[styles.blockBody, { color: colors.textMuted }]}>
          See exactly how clothes look on you before making a purchase. No more
          sizing doubts, no more returns—just confidence in every purchase.
        </Text>
        <Pressable
          onPress={() => router.push("/(tabs)/browse")}
          style={({ pressed }) => [
            styles.primaryBtn,
            { opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Text style={styles.primaryBtnText}>Show Brands</Text>
        </Pressable>
        <RNView style={styles.checkRow}>
          {["Instant Results", "Perfect Fit", "No Returns Needed"].map((t) => (
            <Text key={t} style={[styles.checkItem, { color: colors.textMuted }]}>
              ✓ {t}
            </Text>
          ))}
        </RNView>
      </View>

      <View style={[styles.block, { backgroundColor: colors.surface }]}>
        <RNView style={styles.trendingHeader}>
          <Text style={styles.blockTitle}>Trending Now</Text>
          <Pressable onPress={() => goBrowse({ filter: "trending" })}>
            <Text style={styles.link}>See All</Text>
          </Pressable>
        </RNView>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productRow}
        >
          {trending.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => router.push(`/product/${p.id}`)}
              style={styles.card}
            >
              <Image
                source={{ uri: resolveImageUri(p.images[0]) }}
                style={styles.cardImg}
                resizeMode="cover"
              />
              <Text style={styles.cardTitle} numberOfLines={2}>
                {p.title}
              </Text>
              <Text style={[styles.cardPrice, { color: colors.textMuted }]}>
                {p.price}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={[styles.block, { backgroundColor: colors.background }]}>
        <Text style={styles.blockTitle}>
          Ready to Transform Your Shopping Experience?
        </Text>
        <Text style={[styles.blockBody, { color: colors.textMuted }]}>
          Step into the future of fashion with our AI-powered fitting room. See
          exactly how clothes look on you before making a purchase.
        </Text>
        <Pressable
          onPress={() => router.push("/(tabs)/browse")}
          style={({ pressed }) => [
            styles.primaryBtn,
            { opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Text style={styles.primaryBtnText}>Try Fitting Room</Text>
        </Pressable>
        <Pressable
          onPress={() => goBrowse({})}
          style={({ pressed }) => [
            styles.outlineBtn,
            { marginTop: 12, borderColor: "#000", opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Text style={styles.outlineBtnText}>Browse All Brands</Text>
        </Pressable>
      </View>

      <View style={[styles.block, { backgroundColor: colors.surface }]}>
        <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
          Popular searches
        </Text>
        <RNView style={styles.popularRow}>
          {POPULAR.map((p) => (
            <Pressable
              key={p}
              onPress={() => goBrowse({ search: p })}
              style={({ pressed }) => [
                styles.popularChip,
                {
                  borderColor: colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text>{p}</Text>
            </Pressable>
          ))}
        </RNView>
      </View>

      <Text style={[styles.footerNote, { color: colors.textMuted }]}>
        The Fitting Room Platform · 2D clothing try-on
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  heroSub: {
    textAlign: "center",
    fontSize: 17,
    marginTop: 8,
    marginBottom: 20,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  searchBtn: {
    backgroundColor: "#000",
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  searchBtnText: { color: "#fff", fontWeight: "700" },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  catRow: { gap: 8, paddingBottom: 8 },
  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
  },
  catChipText: { fontWeight: "600", fontSize: 14 },
  outlineBtn: {
    marginTop: 16,
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderRadius: 6,
  },
  outlineBtnText: { fontWeight: "700", color: "#000" },
  block: { padding: 20, marginTop: 8 },
  blockTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 10,
    textAlign: "center",
  },
  blockBody: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    marginBottom: 16,
  },
  primaryBtn: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  primaryBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  checkRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
  },
  checkItem: { fontSize: 13, fontWeight: "500" },
  trendingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  link: { fontWeight: "700", color: "#000", textDecorationLine: "underline" },
  productRow: { gap: 12, paddingVertical: 4 },
  card: {
    width: 160,
    marginRight: 12,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e5e5e5",
  },
  cardImg: { width: "100%", height: 140, backgroundColor: "#f3f4f6" },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    padding: 8,
    paddingBottom: 4,
  },
  cardPrice: { fontSize: 13, paddingHorizontal: 8, paddingBottom: 8 },
  smallLabel: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  popularRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  popularChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: "#fff",
  },
  footerNote: { textAlign: "center", fontSize: 12, padding: 20 },
});
