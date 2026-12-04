// src/modules/landing/helpers/useOpenApp.ts

import { useNavigate } from "react-router-dom";
import AppRoutes from "../../../AppRoutes";
import { detectMobilePlatform, openNativeApp } from "./nativeApp.helper";

/**
 * Returns a callback that opens AtomicOS for the current visitor:
 * - phones/tablets: hand off to the installed native app, falling back to the
 *   store listing or the Platforms download section;
 * - desktop: smoothly scrolls to the Platforms / Download App section.
 */
export const useOpenApp = () => {
  const navigate = useNavigate();

  const scrollToPlatforms = () => {
    const el = document.getElementById("Platforms");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate(`${AppRoutes.client.public.ROOT}#Platforms`);
  };

  return () => {
    const platform = detectMobilePlatform();

    if (platform) {
      openNativeApp(platform, {
        fallbackUrl: new URL(
          `${AppRoutes.client.public.ROOT}#Platforms`,
          window.location.origin,
        ).toString(),
        onFallback: scrollToPlatforms,
      });
      return;
    }

    scrollToPlatforms();
  };
};

export default useOpenApp;
