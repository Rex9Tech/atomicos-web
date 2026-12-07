// src/modules/landing/components/PlatformsSection.tsx

import React from "react";
import { brand } from "../../../assets";
import { Asset } from "../../../design";
import { StoreBadgeButton } from "./StoreBadges";

export const PlatformsSection: React.FC<{ id?: string }> = ({
  id = "Platforms",
}) => {
  return (
    <section id={id} className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-3xl mb-9 space-y-3 al-reveal">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          One workspace, on iOS &amp; Android.
        </h2>
        <p className="text-sm sm:text-base text-base-content/70 leading-relaxed">
          Record meetings, capture notes, and ask AI anything right from your
          phone. Everything stays securely synced to your account.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="al-bento-a rounded-2xl p-6 sm:p-8 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 al-reveal">
          <div className="flex items-center justify-between gap-3">
            <span className="al-neu-medallion-sm">
              <Asset
                asset={brand.appIcon}
                showLoadingPlaceholder={false}
                className="w-11 h-11 rounded-xl"
              />
            </span>
            <span className="al-chip text-primary-light!">iOS</span>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold tracking-tight">
              Native iOS app
            </h3>
            <p className="text-sm text-base-content/75 leading-relaxed">
              Built for touch, with live recording, AI summaries, and your atoms
              close at hand.
            </p>
          </div>
          <div className="mt-auto pt-1">
            <StoreBadgeButton platform="ios" size="md" />
          </div>
        </div>

        <div className="al-surface al-surface-hover rounded-2xl p-6 sm:p-8 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 al-reveal">
          <div className="flex items-center justify-between gap-3">
            <span className="al-neu-medallion-sm">
              <Asset
                asset={brand.appIcon}
                showLoadingPlaceholder={false}
                className="w-11 h-11 rounded-xl"
              />
            </span>
            <span className="al-chip text-primary-light!">Android</span>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold tracking-tight">
              Native Android app
            </h3>
            <p className="text-sm text-base-content/70 leading-relaxed">
              The same workspace, tuned for Android from the ground up.
            </p>
          </div>
          <div className="mt-auto pt-1">
            <StoreBadgeButton platform="android" size="md" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformsSection;
