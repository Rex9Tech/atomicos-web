// src/modules/admin/ai/constants.ts

export const ADMIN_AI_PROFILE_SORT_KEYS = {
  CREATED_AT: "created_at",
  KEY: "key",
  NAME: "name",
  TEMPERATURE: "temperature",
  PROVIDER: "provider",
  MODEL: "model",
  ENABLED: "enabled",
} as const;

export const ADMIN_AI_PRICE_SORT_KEYS = {
  CREATED_AT: "created_at",
  UPDATED_AT: "updated_at",
  PROVIDER: "provider",
  MODEL: "model",
  CURRENCY: "currency",
  INPUT_COST: "input_cost_per_million",
  CACHED_COST: "cached_cost_per_million",
  OUTPUT_COST: "output_cost_per_million",
  DISCARDED_AT: "discarded_at",
} as const;

export const ADMIN_AI_RUN_SORT_KEYS = {
  CREATED_AT: "created_at",
  LATENCY_MS: "latency_ms",
  PROMPT_TOKENS: "prompt_tokens",
  COMPLETION_TOKENS: "completion_tokens",
  TOTAL_TOKENS: "total_tokens",
  COST: "cost",
  FEATURE: "feature",
  STATUS: "status",
  MODEL: "model",
  PROVIDER: "provider",
} as const;

export const ADMIN_AI_RUN_STATUS = {
  QUEUED: "queued",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
} as const;

export const AI_PRICING_CONSTANTS = {
  DECIMALS: 6,
  CURRENCY: "usd",
  CURRENCY_SYMBOL: "$",
} as const;

export type TAdminAiRunStatus =
  (typeof ADMIN_AI_RUN_STATUS)[keyof typeof ADMIN_AI_RUN_STATUS];

export const AI_PROVIDERS = {
  GEMINI: "gemini",
  DEEPSEEK: "deepseek",
} as const;

export const DEFAULT_AI_PROVIDER = AI_PROVIDERS.GEMINI;
export const DEFAULT_AI_MODEL = "gemini-3.5-flash";

export const AI_PROVIDER_OPTIONS = [
  { value: "gemini", label: "Google Gemini" },
  { value: "deepseek", label: "DeepSeek" },
] as const;

export const AI_PROVIDER_MODELS: Record<
  string,
  { value: string; label: string }[]
> = {
  gemini: [
    { value: "gemini-3.5-flash", label: "Gemini 3.5 Flash" },
    { value: "gemini-3.8-flash", label: "Gemini 3.8 Flash" },
    { value: "gemini-3.6-flash", label: "Gemini 3.6 Flash" },
    { value: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite" },
    { value: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro (Preview)" },
    { value: "gemini-3.1-flash-lite", label: "Gemini 3.1 Flash-Lite" },
    { value: "gemini-3-flash-preview", label: "Gemini 3 Flash (Preview)" },
    { value: "gemini-2.5-flash", label: "Gemini 2.5 Flash" },
    { value: "gemini-2.5-flash-lite", label: "Gemini 2.5 Flash-Lite" },
    { value: "gemini-2.5-pro", label: "Gemini 2.5 Pro" },
  ],
  deepseek: [
    { value: "deepseek-chat", label: "DeepSeek Chat (V3)" },
    { value: "deepseek-reasoner", label: "DeepSeek Reasoner (R1)" },
    { value: "deepseek-v4-flash", label: "DeepSeek V4 Flash" },
  ],
};

export const AI_PROFILE_KEY_PRESETS = [
  { value: "chat_default", label: "chat_default (Default Chat)" },
  { value: "customer_support", label: "customer_support (Customer Support)" },
  { value: "code_assistant", label: "code_assistant (Code Assistant)" },
  { value: "summarize", label: "summarize (Summarization)" },
  { value: "translate", label: "translate (Translation)" },
  { value: "analyze", label: "analyze (Analysis)" },
] as const;

export const ADMIN_AI_RUN_STATUS_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "completed", label: "Completed" },
  { value: "processing", label: "Processing" },
  { value: "failed", label: "Failed" },
  { value: "queued", label: "Queued" },
] as const;

export const ADMIN_AI_FEATURE_OPTIONS = [
  { value: "", label: "All Features" },
  { value: "chat", label: "Chat" },
  { value: "summarize", label: "Summarize" },
  { value: "translate", label: "Translate" },
  { value: "analyze", label: "Analyze" },
  { value: "transcribe", label: "Live Transcribe" },
] as const;

export const ADMIN_AI_PROFILE_STATUS_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
] as const;
