// src/design/elements/colors.ts

export const colors = {
  // AtomicOS Brand Palette (Emerald Green + Slate-Clay Soft UI)
  primary: "#22C55E",
  primaryLight: "#4ADE80",
  primaryDark: "#15803D",
  secondary: "#34D399",
  accent: "#166534",
  primaryContent: "#052E16",

  // Neon Glow Colors
  glowWhite: "#F0FDF4",
  glowOuter: "#14532D",

  // Semantic (Unified across Day & Night themes)
  semantic: {
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#38BDF8",
  },

  // Shadow & Elevation Alpha Colors (consumed by shadows.ts)
  shadow: {
    blackXs: "rgba(0, 0, 0, 0.08)",
    blackSm: "rgba(0, 0, 0, 0.08)",
    blackMd: "rgba(0, 0, 0, 0.10)",
    slateXs: "rgba(17, 24, 39, 0.04)",
    slateSm: "rgba(17, 24, 39, 0.06)",
    glow: "rgba(34, 197, 94, 0.40)",
    glassDayHover: "rgba(34, 197, 94, 0.14)",
    glassNightCard: "rgba(34, 197, 94, 0.25)",
    glassNightHover: "rgba(34, 197, 94, 0.40)",
  },

  // Day Theme (Light Mode - Emerald & Pure Black, High Contrast)
  day: {
    primary: "#16A34A",
    primaryRgb: "22, 163, 74",
    primaryLight: "#22C55E",
    primaryDark: "#15803D",
    primaryContent: "#FFFFFF",
    background: "#FAFAF8",
    surface: "#FFFFFF",
    card: "#F3F4F6",
    border: "#E5E7EB",
    divider: "#E5E7EB",
    textPrimary: "#0F172A",
    textPrimaryRgb: "15, 23, 42",
    textSecondary: "#1E293B",
    textMuted: "#475569",
    glowWhite: "#F0FDF4",
    glowOuter: "#14532D",
    glowOuterRgb: "20, 83, 45",
  },

  // Night Theme (Dark Slate-Clay Soft UI - mirrors atomicos-mobile)
  night: {
    primary: "#22C55E",
    primaryRgb: "34, 197, 94",
    primaryLight: "#4ADE80",
    primaryDark: "#15803D",
    primaryContent: "#052E16",
    background: "#2F3642",
    surface: "#2B323D",
    card: "#363E4C",
    border: "#3E4756",
    divider: "#384150",
    textPrimary: "#FFFFFF",
    textPrimaryRgb: "255, 255, 255",
    textSecondary: "#DCE4EE",
    textMuted: "#9BA8B8",
    glowWhite: "#F0FDF4",
    glowOuter: "#14532D",
    glowOuterRgb: "20, 83, 45",
  },

  // Theme-Aware Glassmorphism Tokens (Synced with RexOne architecture)
  glass: {
    day: {
      nav: "rgba(255, 255, 255, 0.90)",
      card: "rgba(255, 255, 255, 0.96)",
      cardHover: "rgba(240, 253, 244, 0.98)",
      form: "rgba(255, 255, 255, 0.98)",
      project: "rgba(255, 255, 255, 0.94)",
      projectHover: "rgba(240, 253, 244, 0.98)",
      border: "rgba(229, 231, 235, 0.95)",
      borderHover: "rgba(22, 163, 74, 0.45)",
      tag: "rgba(21, 128, 61, 0.92)",
      tagBg: "rgba(22, 163, 74, 0.08)",
      tagBgHover: "rgba(22, 163, 74, 0.16)",
    },
    night: {
      nav: "rgba(47, 54, 66, 0.88)",
      card: "rgba(47, 54, 66, 0.78)",
      cardHover: "rgba(55, 63, 77, 0.90)",
      form: "rgba(43, 50, 61, 0.88)",
      project: "rgba(38, 45, 56, 0.84)",
      projectHover: "rgba(47, 54, 66, 0.94)",
      border: "rgba(255, 255, 255, 0.08)",
      borderHover: "rgba(34, 197, 94, 0.45)",
      tag: "rgba(34, 197, 94, 0.65)",
      tagBg: "rgba(34, 197, 94, 0.10)",
      tagBgHover: "rgba(34, 197, 94, 0.24)",
    },
  },

  // Centralized Glow & Text Shadow Effects
  effects: {
    heroSign:
      "0 0 0.6rem var(--color-glow-white), 0 0 1.5rem var(--color-primary), -0.2rem 0.1rem 1rem var(--color-primary), 0.2rem 0.1rem 1rem var(--color-primary), 0 -0.5rem 2rem var(--color-primary-dark), 0 0.5rem 3rem var(--color-primary-dark)",
    headingGlow:
      "0 0 0.6rem var(--color-glow-white), 0 0 1.5rem var(--color-primary), -0.2rem 0.1rem 1rem var(--color-primary), 0.2rem 0.1rem 1rem var(--color-primary), 0 -0.5rem 2rem var(--color-primary-dark), 0 0.5rem 3rem var(--color-primary-dark)",
    cardHeading:
      "0 0 6px var(--color-glow-white), 0 0 12px var(--color-primary), 0 0 18px var(--color-primary-dark)",
    navActive:
      "0 0 6px var(--color-glow-white), 0 0 12px var(--color-primary), 0 0 16px var(--color-primary-dark), 0 0 22px var(--color-glow-outer)",
    flickerFull:
      "-1px -1px 0px var(--color-glow-white), 1px 1px 0px var(--color-glow-white), 0 0 10px var(--color-glow-white), 0 0 20px var(--color-primary), 0 0 30px var(--color-primary), 0 0 40px var(--color-primary), 0 0 50px var(--color-primary-dark), 0 0 70px var(--color-primary-dark), 0 0 80px var(--color-glow-outer), 0 0 100px var(--color-glow-outer)",
  },
} as const;

export const BrandColors = {
  PRIMARY: "primary",
  PRIMARY_LIGHT: "primaryLight",
  PRIMARY_DARK: "primaryDark",
  SECONDARY: "secondary",
  ACCENT: "accent",
} as const;

export type BrandColorKey = (typeof BrandColors)[keyof typeof BrandColors];
export type SemanticColorKey = keyof typeof colors.semantic;
export type GlassTokenKey = keyof typeof colors.glass.night;
export type EffectTokenKey = keyof typeof colors.effects;
