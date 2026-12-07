// src/modules/admin/settings/constants.ts

export const SETTINGS_TABS = {
  RUNTIME: "runtime",
  PREFERENCES: "preferences",
} as const;

export type TSettingsTab = (typeof SETTINGS_TABS)[keyof typeof SETTINGS_TABS];

export const SETTING_CATEGORIES = {
  ALL: "all",
  GENERAL: "general",
  AUTH: "auth",
  EMAIL: "email",
  NOTIFICATION: "notification",
  PAYMENT: "payment",
  CREDITS: "credits",
  AI: "ai",
  SPEECH: "speech",
  MEDIA: "media",
} as const;

export const SETTING_CATEGORY_ORDER = [
  SETTING_CATEGORIES.GENERAL,
  SETTING_CATEGORIES.AUTH,
  SETTING_CATEGORIES.EMAIL,
  SETTING_CATEGORIES.NOTIFICATION,
  SETTING_CATEGORIES.PAYMENT,
  SETTING_CATEGORIES.CREDITS,
  SETTING_CATEGORIES.AI,
  SETTING_CATEGORIES.SPEECH,
  SETTING_CATEGORIES.MEDIA,
] as const;

export const SETTING_VALUE_TYPES = {
  STRING: "string",
  INTEGER: "integer",
  DECIMAL: "decimal",
  BOOLEAN: "boolean",
  URL: "url",
} as const;
