// src/modules/landing/constants.ts

import AppConfig from "../../AppConfig";

function extractHost(rawUrl: string): string {
  try {
    return new URL(rawUrl).host;
  } catch {
    return rawUrl.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  }
}

export const LANDING_DATA = {
  appName: AppConfig.APP_NAME,
  supportEmail: AppConfig.FROM_EMAIL,
  clientHost: extractHost(AppConfig.CLIENT_BASE_URL),
  apiHost: extractHost(AppConfig.SERVER_BASE_URL),
} as const;

/**
 * Deep-link scheme registered by the native app (kept in sync with the Android
 * manifest placeholder and the iOS CFBundleURLSchemes entry).
 */
export const APP_DEEP_LINK_SCHEME = "atomic";

/**
 * Store fallback for visitors who do not have the app installed.
 *
 * The Play Store listing is not live yet, so this stays empty and the button
 * falls back to the web auth flow. When the listing ships, drop in the URL -
 * e.g. "https://play.google.com/store/apps/details?id=com.rex9.atomic" -
 * and every "Open the app" CTA picks it up.
 */
export const PLAY_STORE_URL = "";

export interface ILegalTocItem {
  id: string;
  label: string;
}

export const TERMS_TOC: ILegalTocItem[] = [
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "eligibility", label: "Eligibility & Account Security" },
  { id: "acceptable-use", label: "Acceptable Use & Recording Consent" },
  { id: "subscriptions-billing", label: "Credits, Subscriptions & Billing" },
  { id: "intellectual-property", label: "Your Atoms, Neurons & IP Rights" },
  { id: "ai-disclaimers", label: "AI Transcription & Output Disclaimers" },
  { id: "termination", label: "Account Closure & Suspension" },
  { id: "warranties-liability", label: "Disclaimer & Liability Limits" },
  { id: "governing-law", label: "Governing Law & Dispute Resolution" },
  { id: "modifications", label: "Changes to These Terms" },
  { id: "contact-terms", label: "Contact & Legal Notices" },
];

export const PRIVACY_TOC: ILegalTocItem[] = [
  { id: "overview", label: "Overview & Scope" },
  { id: "collection", label: "Information We Collect" },
  { id: "processing", label: "How We Use Your Data" },
  { id: "storage-security", label: "Storage, Security & Retention" },
  { id: "subprocessors", label: "Third-Party Sub-processors" },
  { id: "cookies-storage", label: "Cookies, Tokens & Local Storage" },
  { id: "user-rights", label: "Your Rights & Choices (GDPR/CCPA)" },
  { id: "ai-processing", label: "AI Workflows & Workspace Isolation" },
  { id: "children-privacy", label: "Children's Privacy" },
  { id: "policy-updates", label: "Changes to this Policy" },
  { id: "contact-info", label: "Contact & Legal Inquiries" },
];
