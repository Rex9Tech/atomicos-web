// src/modules/landing/pages/legal.test.ts

import { describe, it, expect } from "vitest";
import AppRoutes from "../../../AppRoutes";
import { LANDING_DATA, PRIVACY_TOC, TERMS_TOC } from "../constants";

describe("Legal Routes & Constants", () => {
  it("defines public routes for privacy policy and terms and conditions", () => {
    expect(AppRoutes.client.public.PRIVACY_POLICY).toBe("/privacy");
    expect(AppRoutes.client.public.TERMS_AND_CONDITIONS).toBe("/terms");
  });

  it("ensures public legal routes are distinct from each other and root", () => {
    expect(AppRoutes.client.public.PRIVACY_POLICY).not.toBe(
      AppRoutes.client.public.TERMS_AND_CONDITIONS,
    );
    expect(AppRoutes.client.public.PRIVACY_POLICY).not.toBe(
      AppRoutes.client.public.ROOT,
    );
    expect(AppRoutes.client.public.TERMS_AND_CONDITIONS).not.toBe(
      AppRoutes.client.public.ROOT,
    );
  });

  it("derives LANDING_DATA dynamically from AppConfig", () => {
    expect(LANDING_DATA.appName).toBe("AtomicOS");
    expect(LANDING_DATA.supportEmail).toBe("support@example.com");
    expect(LANDING_DATA.clientHost).toBe("localhost:5173");
    expect(LANDING_DATA.apiHost).toBe("localhost:3000");
  });

  it("provides unique TOC ids and clean unnumbered labels on Terms and Privacy pages", () => {
    for (const toc of [TERMS_TOC, PRIVACY_TOC]) {
      const ids = toc.map((item) => item.id);
      expect(new Set(ids).size).toBe(toc.length);
      for (const item of toc) {
        expect(item.label).not.toMatch(/^\d+\./);
      }
    }
  });
});
