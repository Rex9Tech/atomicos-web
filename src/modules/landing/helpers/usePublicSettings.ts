// src/modules/landing/helpers/usePublicSettings.ts

import { useEffect, useState } from "react";
import AppRoutes from "../../../AppRoutes";
import { api } from "../../../services/api.service";
import { PLAY_STORE_URL } from "../constants";

export interface IPublicAppSettings {
  free_credits_enabled: boolean;
  free_credits_amount: number;
  configured_free_credits_amount?: number;
  feedback_reward_enabled: boolean;
  feedback_reward_credits: number;
  configured_feedback_reward_credits?: number;
  ios_store_url?: string | null;
  android_store_url?: string | null;
}

const DEFAULT_SETTINGS: IPublicAppSettings = {
  free_credits_enabled: true,
  free_credits_amount: 10,
  configured_free_credits_amount: 10,
  feedback_reward_enabled: false,
  feedback_reward_credits: 0,
  configured_feedback_reward_credits: 0,
  ios_store_url: null,
  android_store_url: PLAY_STORE_URL || null,
};

const CACHE_TTL_MS = 60_000;
let cachedSettings: IPublicAppSettings | null = null;
let cachedAt = 0;
let inflightPromise: Promise<IPublicAppSettings> | null = null;

export function invalidatePublicSettingsCache(): void {
  cachedSettings = null;
  cachedAt = 0;
}

async function fetchPublicSettings(): Promise<IPublicAppSettings> {
  if (cachedSettings && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedSettings;
  }
  if (inflightPromise) return inflightPromise;

  inflightPromise = api
    .get<IPublicAppSettings>(AppRoutes.server.public.PUBLIC_SETTINGS)
    .then((response) => {
      const data = response.data?.data as IPublicAppSettings | undefined;
      if (response.data?.status?.success && data) {
        cachedSettings = {
          free_credits_enabled: Boolean(data.free_credits_enabled),
          free_credits_amount: Number(data.free_credits_amount ?? 0),
          configured_free_credits_amount: Number(
            data.configured_free_credits_amount ?? data.free_credits_amount ?? 0,
          ),
          feedback_reward_enabled:
            data.feedback_reward_enabled !== undefined
              ? Boolean(data.feedback_reward_enabled)
              : true,
          feedback_reward_credits: Number(data.feedback_reward_credits ?? 50),
          configured_feedback_reward_credits: Number(
            data.configured_feedback_reward_credits ??
              data.feedback_reward_credits ??
              50,
          ),
          ios_store_url: data.ios_store_url || null,
          android_store_url: data.android_store_url || PLAY_STORE_URL || null,
        };
        cachedAt = Date.now();
        return cachedSettings;
      }
      return DEFAULT_SETTINGS;
    })
    .catch(() => DEFAULT_SETTINGS)
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export const MINUTES_PER_CREDIT = 10;

export function calculateFreeMinutes(credits: number): number {
  if (!Number.isFinite(credits) || credits <= 0) return 0;
  return Math.round(credits * MINUTES_PER_CREDIT);
}

export function formatFreeMinutesSummary(minutes: number): string {
  if (minutes <= 0) return "0 mins";
  const minsText = `${minutes.toLocaleString()} mins`;
  if (minutes < 60) return minsText;
  const hours = minutes / 60;
  const hrsText = Number.isInteger(hours)
    ? `${hours.toLocaleString()} hrs`
    : `~${Math.floor(hours).toLocaleString()} hrs`;
  return `${minsText} (${hrsText})`;
}

export const usePublicSettings = () => {
  const [settings, setSettings] = useState<IPublicAppSettings>(
    cachedSettings ?? DEFAULT_SETTINGS,
  );
  const [isLoaded, setIsLoaded] = useState<boolean>(Boolean(cachedSettings));

  useEffect(() => {
    let active = true;
    void fetchPublicSettings().then((next) => {
      if (!active) return;
      setSettings(next);
      setIsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const hasFreeCreditsPromo =
    settings.free_credits_enabled && settings.free_credits_amount > 0;
  const freeMinutesAmount = hasFreeCreditsPromo
    ? calculateFreeMinutes(settings.free_credits_amount)
    : 0;
  const freeMinutesSummary = formatFreeMinutesSummary(freeMinutesAmount);

  const hasFeedbackReward =
    settings.feedback_reward_enabled && settings.feedback_reward_credits > 0;
  const feedbackRewardMinutes = hasFeedbackReward
    ? calculateFreeMinutes(settings.feedback_reward_credits)
    : 0;
  const feedbackRewardSummary = formatFreeMinutesSummary(feedbackRewardMinutes);

  return {
    freeCreditsEnabled: settings.free_credits_enabled,
    freeCreditsAmount: settings.free_credits_amount,
    freeMinutesAmount,
    freeMinutesSummary,
    hasFreeCreditsPromo,
    feedbackRewardEnabled: settings.feedback_reward_enabled,
    feedbackRewardCredits: settings.feedback_reward_credits,
    feedbackRewardMinutes,
    feedbackRewardSummary,
    hasFeedbackReward,
    iosStoreUrl: settings.ios_store_url ?? null,
    androidStoreUrl: settings.android_store_url ?? null,
    isLoaded,
  };
};

export default usePublicSettings;
