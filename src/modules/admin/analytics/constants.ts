// src/modules/admin/analytics/constants.ts
export const ANALYTICS_COLORS = {
  PRIMARY: "var(--color-primary)",
  SECONDARY: "var(--color-secondary)",
  ACCENT: "var(--color-accent)",
  SUCCESS: "var(--color-success)",
  WARNING: "var(--color-warning)",
  PURPLE: "var(--color-info)",
  MUTED: "var(--color-base-content)",
} as const;

export const ANALYTICS_CARD_LABELS = {
  TOTAL_REVENUE: "Gross Revenue",
  NEW_USERS: "New Users",
  TOTAL_USERS: "Total Users",
  SUBSCRIPTIONS: "Active Subscriptions",
  AI_MESSAGES: "AI Messages",
  TOTAL_MESSAGES: "Total Messages",
  CLIENT_ERRORS: "Client Errors",
  FEEDBACKS: "Feedbacks",
} as const;

export const ATOMIC_OPERATIONS_SERIES_KEYS = {
  ATOMS: "atoms",
  RECORDINGS: "recordings",
  AI_RUNS: "ai_runs",
} as const;

export const ATOMIC_BREAKDOWN_TABS = {
  ATOM_SOURCE: "atoms_by_source",
  ATOM_STATUS: "atoms_by_status",
  AI_FEATURE: "ai_runs_by_feature",
} as const;

export type TAtomicBreakdownTab =
  (typeof ATOMIC_BREAKDOWN_TABS)[keyof typeof ATOMIC_BREAKDOWN_TABS];
