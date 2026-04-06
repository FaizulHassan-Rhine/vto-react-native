import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";
import Colors from "@/constants/Colors";
import { getImageBaseUrl } from "@/data/products";
import { useColorScheme } from "@/components/useColorScheme";

export default function MoreScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const site = getImageBaseUrl();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surface }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.card, { backgroundColor: colors.background }]}>
        <Text style={styles.h1}>The Fitting Room Platform</Text>
        <Text style={[styles.p, { color: colors.textMuted }]}>
          Professional 2D fitting room for clothing. Browse brands, try on
          clothes, and shop with confidence — same experience as our website.
        </Text>
      </View>

      <Text style={styles.section}>For consumers</Text>
      <LinkRow
        label="Browse products"
        onPress={() => router.push("/(tabs)/browse")}
      />
      <LinkRow
        label="Open full website"
        onPress={() => Linking.openURL(site)}
      />

      <Text style={styles.section}>Legal</Text>
      <LinkRow
        label="Privacy Policy"
        onPress={() => Linking.openURL(`${site}/privacy`)}
      />
      <LinkRow
        label="Terms of Service"
        onPress={() => Linking.openURL(`${site}/terms`)}
      />

      <Text style={[styles.copy, { color: colors.textMuted }]}>
        © {new Date().getFullYear()} The Fitting Room Platform. All rights
        reserved.
      </Text>
      <Text style={[styles.envHint, { color: colors.textMuted }]}>
        Image assets load from: {site}
        {"\n"}
        Set EXPO_PUBLIC_SITE_URL to your deployed Next.js URL if needed.
      </Text>
    </ScrollView>
  );
}

function LinkRow({ label, onPress, hint }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.linkRow, { opacity: pressed ? 0.7 : 1 }]}
    >
      <Text style={styles.linkText}>{label}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  card: {
    padding: 18,
    borderRadius: 12,
    marginBottom: 24,
  },
  h1: { fontSize: 22, fontWeight: "800", marginBottom: 10 },
  p: { fontSize: 16, lineHeight: 24 },
  section: {
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 10,
    marginTop: 8,
  },
  linkRow: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e5e5",
  },
  linkText: { fontSize: 16, fontWeight: "600" },
  hint: { fontSize: 12, color: "#6b7280", marginTop: 4 },
  copy: { fontSize: 12, textAlign: "center", marginTop: 28 },
  envHint: { fontSize: 11, textAlign: "center", marginTop: 12, lineHeight: 16 },
});
