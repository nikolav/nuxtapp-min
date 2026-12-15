import type { ThemeDefinition } from "vuetify";
import { COLORS_DARK, TEXT_DARK } from "./colors";

export const dark: ThemeDefinition = {
  dark: true,
  colors: {
    // ===== SURFACE - Dark Charcoal Canvas =====
    background: COLORS_DARK.background, // #1B1C1E
    surface: COLORS_DARK.surface, // #252729
    "surface-bright": COLORS_DARK["surface-bright"], // #313437
    "surface-light": COLORS_DARK["surface-light"], // #202224
    "surface-variant": COLORS_DARK["surface-variant"], // #2E3135

    // ===== ACCENT - Legible Coral-Red & Amber =====
    primary: COLORS_DARK.primary, // #FF6B7A
    "primary-variant": COLORS_DARK["primary-variant"], // #FF9AA4
    accent: COLORS_DARK.accent, // #FFB300
    secondary: COLORS_DARK.secondary, // #C4C8CC
    ui: COLORS_DARK.ui,

    // ===== STATUS =====
    success: COLORS_DARK.success, // #81C995
    warning: COLORS_DARK.warning, // #FFB300
    error: COLORS_DARK.error, // #F28B82
    info: COLORS_DARK.info, // #8AB4F8

    // ===== ON COLORS =====
    "on-background": TEXT_DARK["on-background"], // #F1F3F5
    "on-surface": TEXT_DARK["on-surface"],
    "on-surface-bright": TEXT_DARK.primary,
    "on-surface-light": TEXT_DARK.primary,
    "on-surface-variant": TEXT_DARK.secondary,

    "on-primary": "#1B1C1E",
    "on-primary-variant": "#1B1C1E",
    "on-accent": "#1B1C1E",
    "on-secondary": "#1B1C1E",
    "on-ui": "#1B1C1E",

    "on-success": "#1B1C1E",
    "on-warning": "#1B1C1E",
    "on-error": "#1B1C1E",
    "on-info": "#1B1C1E",
  },
  variables: {
    "border-color": "#454A50",
    "border-opacity": 1,
    "high-emphasis-opacity": 1.0,
    "medium-emphasis-opacity": 0.87,
    "disabled-opacity": 0.45,
    "idle-opacity": 0,
    "hover-opacity": 0.1,
    "focus-opacity": 0.18,
    "selected-opacity": 0.14,
    "activated-opacity": 0.22,
    "pressed-opacity": 0.26,
    "dragged-opacity": 0.1,
    "theme-kbd": "#363A3E",
    "theme-on-kbd": "#F1F3F5",
    "theme-code": "#313437",
    "theme-on-code": "#F1F3F5",
  },
};
