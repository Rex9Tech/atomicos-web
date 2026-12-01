// src/modules/landing/helpers/usePublicSettings.ts

import { useEffect, useState } from "react";
import AppRoutes from "../../../AppRoutes";
import { api } from "../../../services/api.service";
import { PLAY_STORE_URL } from "../constants";

export interface IPublicAppSettings {
  free_credits_enabled: boolean;
  free_credits_amount: number;
  configured_free_credits_amount?: number;
  ios_store_url?: string | null;
  android_store_url?: string | null;
}

const DEFAULT_SETTINGS: IPublicAppSettings = {
  free_credits_enabled: true,
  free_credits_amount: 100,
  configured_free_credits_amount: 100,
  ios_store_url: null,
  android_store_url: PLAY_STORE_URL || null,
};

let cachedSettings: IPublicAppSettings | null = null;
let inflightPromise: Promise<IPublicAppSettings> | null = null;

async function fetchPublicSettings(): Promise<IPublicAppSettings> {
  if (cachedSettings) return cachedSettings;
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
          ios_store_url: data.ios_store_url || null,
          android_store_url: data.android_store_url || PLAY_STORE_URL || null,
        };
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

  return {
    freeCreditsEnabled: settings.free_credits_enabled,
    freeCreditsAmount: settings.free_credits_amount,
    hasFreeCreditsPromo,
    iosStoreUrl: settings.ios_store_url ?? null,
    androidStoreUrl: settings.android_store_url ?? null,
    isLoaded,
  };
};

export default usePublicSettings;
