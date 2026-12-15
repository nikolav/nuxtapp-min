export const COLORS_LIGHT = {
  // Core colors - Bold corporate red primary + charcoal slate secondary
  primary: "#C8102E", // Petrol-inspired vivid crimson/red
  "primary-variant": "#9E0B22", // Darker crimson for pressed/hover emphasis
  accent: "#D96B00", // Warm energy amber/orange accent
  secondary: "#2C2E30", // Charcoal slate for strong hierarchy
  ui: "#C8102E",

  // Surfaces - Clean white canvas with subtle slate separation
  background: "#FFFFFF", // Pure white main page canvas
  surface: "#FFFFFF", // Crisp card/surface white
  "surface-bright": "#FFFFFF",
  "surface-light": "#F5F6F7", // Subtle light slate surface
  "surface-variant": "#ECEEF0", // Soft neutral tint for chips/containers

  // Status - High-contrast semantic indicators
  success: "#2E7D32",
  "success-bg": "#E8F5E9",
  warning: "#D96B00",
  "warning-bg": "#FFF3E0",
  error: "#C62828",
  "error-bg": "#FFEBEE",
  info: "#1565C0",
  "info-bg": "#E3F2FD",
};

export const COLORS_DARK = {
  // Core colors - Legible coral-red primary + light slate secondary on dark
  primary: "#FF6B7A", // Bright coral-red for dark mode contrast
  "primary-variant": "#FF9AA4",
  accent: "#FFB300", // Warm amber for dark mode
  secondary: "#C4C8CC", // Light slate for secondary elements
  ui: "#FF6B7A",

  // Surfaces - Dark charcoal inspired by the lower footer band
  background: "#1B1C1E", // Deep charcoal base
  surface: "#252729", // Elevated charcoal card/surface
  "surface-bright": "#313437",
  "surface-light": "#202224",
  "surface-variant": "#2E3135",

  // Status - Bright and readable on dark surfaces
  success: "#81C995",
  "success-bg": "#1E3A2A",
  warning: "#FFB300",
  "warning-bg": "#332A1A",
  error: "#F28B82",
  "error-bg": "#3A1C1C",
  info: "#8AB4F8",
  "info-bg": "#174EA6",
};

// ===== HIGH CONTRAST TEXT COLORS =====
export const TEXT_LIGHT = {
  primary: "#1E2022", // Near-black charcoal for crisp body/heading text
  secondary: "#5A5F66", // Muted slate for descriptions and captions
  disabled: "#9AA0A6", // Subtle disabled state
  hint: "#767C84", // Helper/hint text
  "on-surface": "#1E2022",
  "on-background": "#1E2022",
};

export const TEXT_DARK = {
  primary: "#F1F3F5", // Crisp off-white for dark mode readability
  secondary: "#B8BEC4", // Muted light gray for secondary labels/links
  disabled: "#6C727A", // Muted disabled state
  hint: "#8A9098", // Hint text on dark
  "on-surface": "#F1F3F5",
  "on-background": "#F1F3F5",
};

export const PRIMARY = {
  light: COLORS_LIGHT.primary,
  dark: COLORS_DARK.primary,
};
