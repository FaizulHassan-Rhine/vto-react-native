import { Alert, Pressable, ScrollView, StyleSheet, Image, View as RNView } from "react-native";

import { Text, View } from "@/components/Themed";
import Colors from "@/constants/Colors";
import { useCart } from "@/context/CartContext";
import { resolveImageUri } from "@/data/products";
import { useColorScheme } from "@/components/useColorScheme";

export default function CartScreen() {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalItems } =
    useCart();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const checkout = () => {
    Alert.alert(
      "Checkout",
      "In production this would continue to secure checkout — same flow as the website demo.",
      [{ text: "OK" }]
    );
  };

  if (items.length === 0) {
    return (
      <View style={[styles.emptyWrap, { backgroundColor: colors.surface }]}>
        <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
        <Text style={[styles.emptySub, { color: colors.textMuted }]}>
          Start adding products from Browse or Home.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surface }]}
      contentContainerStyle={styles.content}
    >
      {items.map((line) => (
        <RNView
          key={line.id}
          style={[
            styles.line,
            { backgroundColor: colors.background, borderColor: colors.border },
          ]}
        >
          <Image
            source={{
              uri: line.image.startsWith("http")
                ? line.image
                : resolveImageUri(line.image),
            }}
            style={styles.thumb}
          />
          <RNView style={styles.lineBody}>
            <Text style={styles.lineTitle} numberOfLines={2}>
              {line.title}
            </Text>
            <Text style={[styles.lineBrand, { color: colors.textMuted }]}>
              {line.brand}
            </Text>
            <Text style={styles.linePrice}>{line.price}</Text>
            <RNView style={styles.qtyRow}>
              <Pressable
                onPress={() => updateQuantity(line.id, line.quantity - 1)}
                style={styles.qtyBtn}
              >
                <Text style={styles.qtyBtnText}>−</Text>
              </Pressable>
              <Text style={styles.qty}>{line.quantity}</Text>
              <Pressable
                onPress={() => updateQuantity(line.id, line.quantity + 1)}
                style={styles.qtyBtn}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </Pressable>
              <Pressable
                onPress={() => removeFromCart(line.id)}
                style={styles.remove}
              >
                <Text style={{ color: "#b91c1c", fontWeight: "600" }}>Remove</Text>
              </Pressable>
            </RNView>
          </RNView>
        </RNView>
      ))}

      <Text style={styles.summary}>
        Items: {getTotalItems()}
      </Text>

      <Pressable style={styles.checkoutBtn} onPress={checkout}>
        <Text style={styles.checkoutText}>Checkout</Text>
      </Pressable>

      <Pressable
        onPress={() =>
          Alert.alert("Clear cart?", "Remove all items?", [
            { text: "Cancel", style: "cancel" },
            { text: "Clear", style: "destructive", onPress: clearCart },
          ])
        }
      >
        <Text style={[styles.clearLink, { color: colors.textMuted }]}>
          Clear cart
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  emptyWrap: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  emptyTitle: { fontSize: 24, fontWeight: "800", marginBottom: 8 },
  emptySub: { fontSize: 16, textAlign: "center" },
  line: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  thumb: { width: 88, height: 88, borderRadius: 8, backgroundColor: "#eee" },
  lineBody: { flex: 1, marginLeft: 12 },
  lineTitle: { fontSize: 16, fontWeight: "700" },
  lineBrand: { fontSize: 13, marginTop: 2 },
  linePrice: { fontSize: 15, fontWeight: "700", marginTop: 6 },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 12,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyBtnText: { fontSize: 18, fontWeight: "700" },
  qty: { fontSize: 16, fontWeight: "600", minWidth: 24, textAlign: "center" },
  remove: { marginLeft: "auto" },
  summary: { fontSize: 16, fontWeight: "600", marginVertical: 16 },
  checkoutBtn: {
    backgroundColor: "#000",
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontWeight: "800", fontSize: 17 },
  clearLink: { textAlign: "center", marginTop: 16, fontWeight: "600" },
});
