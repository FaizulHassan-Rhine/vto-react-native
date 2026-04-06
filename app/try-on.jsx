import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";
import Colors from "@/constants/Colors";
import { getProductById } from "@/data/products";
import { useColorScheme } from "@/components/useColorScheme";

export default function TryOnScreen() {
  const { productId } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const product = productId
    ? getProductById(parseInt(String(productId), 10))
    : undefined;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surface }]}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Fitting room</Text>
      <Text style={[styles.lead, { color: colors.textMuted }]}>
        Experience professional 2D try-on — the same journey as on the website.
        Upload a photo and preview how items look on you.
      </Text>

      {product ? (
        <View style={[styles.card, { backgroundColor: colors.background }]}>
          <Text style={styles.cardTitle}>Selected product</Text>
          <Text style={styles.cardName}>{product.title}</Text>
          <Text style={[styles.cardSub, { color: colors.textMuted }]}>
            {product.brand} · {product.price}
          </Text>
        </View>
      ) : null}

      <Text style={[styles.body, { color: colors.textMuted }]}>
        The web app includes the full try-on UI (photo upload, result, add to
        cart). This screen keeps navigation and copy aligned; wire camera and
        your try-on API when you connect production services.
      </Text>

      <Pressable
        style={styles.primaryBtn}
        onPress={() => router.push("/(tabs)/browse")}
      >
        <Text style={styles.primaryBtnText}>Browse products</Text>
      </Pressable>

      <Pressable onPress={() => router.back()}>
        <Text style={[styles.back, { color: colors.textMuted }]}>← Back</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: "900", marginBottom: 12 },
  lead: { fontSize: 17, lineHeight: 26, marginBottom: 20 },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e5e5e5",
    marginBottom: 20,
  },
  cardTitle: { fontSize: 12, fontWeight: "800", textTransform: "uppercase" },
  cardName: { fontSize: 18, fontWeight: "800", marginTop: 6 },
  cardSub: { fontSize: 14, marginTop: 4 },
  body: { fontSize: 15, lineHeight: 24, marginBottom: 24 },
  primaryBtn: {
    backgroundColor: "#000",
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 16,
  },
  primaryBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  back: { fontSize: 15, fontWeight: "600", textAlign: "center" },
});
