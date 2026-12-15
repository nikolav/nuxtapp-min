import type { ThemeDefinition } from "vuetify";
import { COLORS_LIGHT, TEXT_LIGHT } from "./colors";

export const light: ThemeDefinition = {
  dark: false,
  colors: {
    // ===== SURFACE - Crisp White Canvas =====
    background: COLORS_LIGHT.background, // #FFFFFF
    surface: COLORS_LIGHT.surface, // #FFFFFF
    "surface-bright": COLORS_LIGHT["surface-bright"], // #FFFFFF
    "surface-light": COLORS_LIGHT["surface-light"], // #F5F6F7
    "surface-variant": COLORS_LIGHT["surface-variant"], // #ECEEF0

    // ===== ACCENT - Bold Red & Charcoal =====
    primary: COLORS_LIGHT.primary, // #C8102E
    "primary-variant": COLORS_LIGHT["primary-variant"], // #9E0B22
    accent: COLORS_LIGHT.accent, // #D96B00
    secondary: COLORS_LIGHT.secondary, // #2C2E30
    ui: COLORS_LIGHT.ui,

    // ===== STATUS =====
    success: COLORS_LIGHT.success, // #2E7D32
    warning: COLORS_LIGHT.warning, // #D96B00
    error: COLORS_LIGHT.error, // #C62828
    info: COLORS_LIGHT.info, // #1565C0

    // ===== ON COLORS =====
    "on-background": TEXT_LIGHT["on-background"], // #1E2022
    "on-surface": TEXT_LIGHT["on-surface"],
    "on-surface-bright": TEXT_LIGHT.primary,
    "on-surface-light": TEXT_LIGHT.primary,
    "on-surface-variant": TEXT_LIGHT.secondary,

    "on-primary": "#FFFFFF",
    "on-primary-variant": "#FFFFFF",
    "on-accent": "#FFFFFF",
    "on-secondary": "#FFFFFF",
    "on-ui": "#FFFFFF",

    "on-success": "#FFFFFF",
    "on-warning": "#FFFFFF",
    "on-error": "#FFFFFF",
    "on-info": "#FFFFFF",
  },
  variables: {
    "border-color": "#D0D4D9",
    "border-opacity": 1,
    "high-emphasis-opacity": 1.0,
    "medium-emphasis-opacity": 0.87,
    "disabled-opacity": 0.4,
    "idle-opacity": 0,
    "hover-opacity": 0.06,
    "focus-opacity": 0.15,
    "selected-opacity": 0.1,
    "activated-opacity": 0.18,
    "pressed-opacity": 0.2,
    "dragged-opacity": 0.08,
    "theme-kbd": "#ECEEF0",
    "theme-on-kbd": "#1E2022",
    "theme-code": "#F5F6F7",
    "theme-on-code": "#1E2022",
  },
};
