import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  View as RNView,
} from "react-native";

import { Text, View } from "@/components/Themed";
import Colors from "@/constants/Colors";
import {
  CATEGORIES,
  getActiveProducts,
  resolveImageUri,
} from "@/data/products";
import { useColorScheme } from "@/components/useColorScheme";

export default function BrowseScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [searchQuery, setSearchQuery] = useState(params.search ?? "");
  const [category, setCategory] = useState(params.category ?? "All");

  const products = useMemo(() => {
    let list = getActiveProducts();
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      );
    }
    if (category && category !== "All") {
      list = list.filter((p) => p.category === category);
    }
    const brand = params.brand;
    if (brand) {
      list = list.filter(
        (p) => p.brand.toLowerCase() === decodeURIComponent(brand).toLowerCase()
      );
    }
    return list;
  }, [searchQuery, category, params.brand]);

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <RNView
        style={[
          styles.searchRow,
          { backgroundColor: colors.background, borderColor: colors.border },
        ]}
      >
        <TextInput
          placeholder="Search products, brands, styles..."
          placeholderTextColor={colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={[styles.searchInput, { color: colors.text }]}
          returnKeyType="search"
        />
      </RNView>

      <ScrollCategories
        category={category}
        onSelect={setCategory}
        colors={colors}
      />

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.textMuted }]}>
            No products match your filters.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.tile,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
            onPress={() => router.push(`/product/${item.id}`)}
          >
            <Image
              source={{ uri: resolveImageUri(item.images[0]) }}
              style={styles.tileImg}
              resizeMode="cover"
            />
            <Text style={styles.tileTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={[styles.tileBrand, { color: colors.textMuted }]}>
              {item.brand}
            </Text>
            <Text style={styles.tilePrice}>{item.price}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

function ScrollCategories({ category, onSelect, colors }) {
  return (
    <RNView style={styles.catWrap}>
      <FlatList
        horizontal
        data={[...CATEGORIES]}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catList}
        renderItem={({ item }) => {
          const active = category === item;
          return (
            <Pressable
              onPress={() => onSelect(item)}
              style={[
                styles.catPill,
                {
                  borderColor: active ? "#000" : colors.border,
                  backgroundColor: active ? "#000" : colors.background,
                },
              ]}
            >
              <Text
                style={[styles.catPillText, { color: active ? "#fff" : colors.text }]}
              >
                {item}
              </Text>
            </Pressable>
          );
        }}
      />
    </RNView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchRow: {
    marginHorizontal: 16,
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 12,
  },
  searchInput: { paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  catWrap: { marginTop: 12, marginBottom: 8 },
  catList: { paddingHorizontal: 12, gap: 8 },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  catPillText: { fontWeight: "600", fontSize: 14 },
  listContent: { padding: 12, paddingBottom: 32 },
  row: { justifyContent: "space-between", marginBottom: 12 },
  tile: {
    width: "48%",
    borderRadius: 10,
    borderWidth: 1,
    overflow: "hidden",
    paddingBottom: 10,
  },
  tileImg: { width: "100%", height: 160, backgroundColor: "#f3f4f6" },
  tileTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 8,
    paddingHorizontal: 10,
  },
  tileBrand: { fontSize: 12, paddingHorizontal: 10, marginTop: 2 },
  tilePrice: {
    fontSize: 14,
    fontWeight: "700",
    paddingHorizontal: 10,
    marginTop: 4,
  },
  empty: { textAlign: "center", marginTop: 40, fontSize: 16 },
});
