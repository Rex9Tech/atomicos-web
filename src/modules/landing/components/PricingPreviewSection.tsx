// src/modules/landing/components/PricingPreviewSection.tsx

import React from "react";
import { iconsLib } from "../../../assets";
import { Button, ButtonVariants, ComponentSizes } from "../../../design";
import { useOpenApp, usePublicSettings } from "../helpers";

const BASE_FREE_PERKS = [
  "Unlimited notes, files, and molecules",
  "Live meeting recording & AI summaries",
  "Google Calendar sync & meeting reminders",
  "English & Burmese interface and speech",
];

const FLEX_PERKS = [
  "Top up credits anytime — no lock-in",
  "Pay with KBZPay, WavePay, AyaPay, or MMQR",
  "International cards supported via Stripe",
  "Longer meetings, more AI chats & summaries",
  "Export or delete your data anytime",
];

const PAYMENT_METHODS = ["KBZPay", "WavePay", "AyaPay", "MMQR", "Card"];

export const PricingPreviewSection: React.FC<{ id?: string }> = ({
  id = "Pricing",
}) => {
  const openApp = useOpenApp();
  const { hasFreeCreditsPromo, freeCreditsAmount } = usePublicSettings();

  const freePerks = hasFreeCreditsPromo
    ? [
        `${freeCreditsAmount.toLocaleString()} free starter credits included on signup`,
        ...BASE_FREE_PERKS,
      ]
    : ["Free workspace to get started immediately", ...BASE_FREE_PERKS];

  return (
    <section id={id} className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-3xl mb-9 space-y-3 al-reveal">
        <div className="al-chip">
          <iconsLib.sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold tracking-wider uppercase">
            Simple, transparent pricing
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Start free. Pay only when you need more.
        </h2>
        <p className="text-sm sm:text-base text-base-content/70 leading-relaxed">
          {hasFreeCreditsPromo ? (
            <>
              Every new workspace starts with{" "}
              <span className="text-primary font-bold">
                {freeCreditsAmount.toLocaleString()} free credits
              </span>{" "}
              — no credit card required. Top up in seconds with the wallets you
              already use.
            </>
          ) : (
            <>
              Create your workspace in seconds — no credit card required. Top up
              credits anytime with the wallets you already use.
            </>
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Free Starter */}
        <div className="al-bento-a border border-glass-border rounded-2xl p-6 sm:p-8 flex flex-col gap-6 al-reveal">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold tracking-tight">Free Starter</h3>
              <p className="text-xs text-base-content/70 mt-0.5">
                Everything you need to try AtomicOS on real meetings
              </p>
            </div>
            <span className="al-chip text-primary!">
              {hasFreeCreditsPromo
                ? `${freeCreditsAmount.toLocaleString()} free credits`
                : "$0 to start"}
            </span>
          </div>

          <ul className="space-y-2.5 text-sm text-base-content/85">
            {freePerks.map((perk) => (
              <li key={perk} className="flex items-start gap-2.5">
                <iconsLib.check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-2">
            <Button
              variant={ButtonVariants.PRIMARY}
              size={ComponentSizes.LG}
              onClick={openApp}
              className="w-full sm:w-auto rounded-full! bg-primary! border-primary! text-primary-content! font-bold px-7! shadow-[0_6px_30px_rgba(var(--color-primary-rgb),0.28)] hover:bg-primary-dark! hover:border-primary-dark! hover:text-white!"
            >
              {hasFreeCreditsPromo
                ? `Claim ${freeCreditsAmount.toLocaleString()} free credits`
                : "Create free workspace"}
              <iconsLib.arrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Flexible Top-Ups */}
        <div className="al-surface al-surface-hover rounded-2xl p-6 sm:p-8 flex flex-col gap-6 al-reveal">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold tracking-tight">
                Flexible Credits &amp; Plans
              </h3>
              <p className="text-xs text-base-content/70 mt-0.5">
                Scale effortlessly for heavy meeting weeks or teams
              </p>
            </div>
            <span className="text-[11px] font-bold tracking-wider uppercase text-base-content/60">
              Pay as you go
            </span>
          </div>

          <ul className="space-y-2.5 text-sm text-base-content/85">
            {FLEX_PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-2.5">
                <iconsLib.check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-2 flex flex-wrap items-center gap-2">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="rounded-full border border-glass-border bg-glass-card px-3 py-1 text-[11px] font-semibold text-base-content/80"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPreviewSection;
