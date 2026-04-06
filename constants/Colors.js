/** Minimal black / white / gray palette — aligned with vto web app */
const tintColorLight = "#000000";
const tintColorDark = "#ffffff";

export default {
  light: {
    text: "#111111",
    textMuted: "#6B6B6B",
    background: "#ffffff",
    surface: "#F9FAFB",
    border: "#E5E5E5",
    tint: tintColorLight,
    tabIconDefault: "#9ca3af",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ffffff",
    textMuted: "#a3a3a3",
    background: "#000000",
    surface: "#1a1a1a",
    border: "#333333",
    tint: tintColorDark,
    tabIconDefault: "#737373",
    tabIconSelected: tintColorDark,
  },
};
