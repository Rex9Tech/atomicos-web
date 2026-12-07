// src/modules/landing/components/PricingPreviewSection.tsx

import React from "react";
import { iconsLib } from "../../../assets";
import { Button, ButtonVariants, ComponentSizes } from "../../../design";
import { useOpenApp, usePublicSettings } from "../helpers";

interface IPlanTier {
  id: string;
  name: string;
  priceUsd: string;
  originalPriceUsd?: string;
  savingsBadge?: string;
  periodSuffix: string;
  credits: string;
  minutes: string;
  tagline: string;
  popular?: boolean;
  perks: string[];
}

const SUBSCRIPTION_PLANS: IPlanTier[] = [
  {
    id: "month",
    name: "Month",
    priceUsd: "$25",
    periodSuffix: "/month",
    credits: "480 Credits every month",
    minutes: "Up to 4,800 mins (80 hrs) of meetings",
    tagline: "For regular meetings and daily notes",
    popular: true,
    perks: [
      "480 Credits every month",
      "Up to 4,800 mins (80 hrs) of meetings",
      "Live transcription, AI summaries & AI chat",
      "Native iOS & Android calendar + smart reminders",
      "English & Burmese speech and interface",
    ],
  },
  {
    id: "year",
    name: "Year",
    priceUsd: "$240",
    originalPriceUsd: "$300",
    savingsBadge: "Save $60 · 20% off",
    periodSuffix: "/year",
    credits: "5,760 Credits every year (480/mo)",
    minutes: "Up to 57,600 mins (960 hrs) of meetings",
    tagline: "Everything in Month — $20/mo, billed yearly",
    perks: [
      "5,760 Credits every year (480/month)",
      "Up to 57,600 mins (960 hrs) of meetings",
      "Live transcription, AI summaries & AI chat",
      "Native iOS & Android calendar + smart reminders",
      "English & Burmese speech and interface",
    ],
  },
];

const USAGE_BREAKDOWN = [
  {
    label: "Transcription",
    estimate: "Live & Batch Audio",
    detail: "Metered by exact provider audio cost",
  },
  {
    label: "AI Summary",
    estimate: "Token-metered",
    detail: "Based on input & output tokens",
  },
  {
    label: "AI Chat",
    estimate: "Token-metered",
    detail: "Only charged when you chat",
  },
];

const PAYMENT_METHODS = ["Stripe (USD)", "MMQR (MMK)", "KBZPay", "WavePay", "AyaPay"];

export const PricingPreviewSection: React.FC<{ id?: string }> = ({
  id = "Pricing",
}) => {
  const openApp = useOpenApp();
  const { hasFreeCreditsPromo, freeCreditsAmount, freeMinutesSummary } =
    usePublicSettings();

  const renderPlanCard = (plan: IPlanTier) => (
    <div
      key={plan.id}
      className={`rounded-2xl p-6 sm:p-7 flex flex-col gap-5 al-reveal transition-transform duration-200 hover:-translate-y-0.5 ${
        plan.popular
          ? "al-bento-a"
          : "al-surface al-surface-hover"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold tracking-tight">{plan.name}</h3>
          <p className="text-xs text-base-content/65 mt-1">{plan.tagline}</p>
        </div>
        {plan.popular ? (
          <span className="al-chip text-primary! shrink-0">Most popular</span>
        ) : plan.savingsBadge ? (
          <span className="inline-flex items-center rounded-full bg-primary/15 border border-primary/35 px-2.5 py-1 text-xs font-bold text-primary shrink-0">
            {plan.savingsBadge}
          </span>
        ) : null}
      </div>

      <div className="space-y-1.5 border-y border-glass-border py-4">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-4xl font-extrabold tracking-tight text-base-content">
            {plan.priceUsd}
          </span>
          <span className="text-sm text-base-content/60">
            {plan.periodSuffix}
          </span>
          {plan.originalPriceUsd && (
            <span className="text-lg font-bold text-base-content/40 line-through decoration-2 ml-1">
              {plan.originalPriceUsd}
            </span>
          )}
        </div>
        <div className="text-sm font-bold text-primary">{plan.credits}</div>
        <div className="text-xs text-base-content/65">{plan.minutes}</div>
      </div>

      <ul className="space-y-2.5 text-sm text-base-content/85">
        {plan.perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2.5">
            <iconsLib.check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-2">
        <Button
          variant={
            plan.popular ? ButtonVariants.PRIMARY : ButtonVariants.TERTIARY
          }
          size={ComponentSizes.MD}
          fullWidth
          onClick={openApp}
          className={
            plan.popular
              ? "al-neu-btn-primary rounded-full!"
              : "al-neu-btn-clay rounded-full!"
          }
        >
          {hasFreeCreditsPromo
            ? `Start free, upgrade to ${plan.name}`
            : `Get ${plan.name}`}
          <iconsLib.arrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );

  return (
    <section id={id} className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-3xl mb-9 space-y-3 al-reveal">
        <div className="al-chip">
          <iconsLib.sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold tracking-wider uppercase">
            Simple, usage-based pricing
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Flexible plans. Pay only for what you use.
        </h2>
        <p className="text-sm sm:text-base text-base-content/70 leading-relaxed">
          {hasFreeCreditsPromo ? (
            <>
              New users start with{" "}
              <span className="text-primary font-bold">
                {freeCreditsAmount.toLocaleString()} free credits (~
                {freeMinutesSummary} est.)
              </span>{" "}
              on signup — no credit card required. Upgrade anytime with USD
              (Stripe) or MMK (MMQR).
            </>
          ) : (
            <>
              Credits are deducted only for the services you actually use —
              transcription, AI summaries, or AI chat. Pay in USD via Stripe or
              MMK via MMQR.
            </>
          )}
        </p>
      </div>

      {/* Free Signup Bonus Banner */}
      {hasFreeCreditsPromo && (
        <div className="mb-6 al-bento-a rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 al-reveal">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="al-tile h-11 w-11 rounded-2xl flex items-center justify-center shrink-0">
              <iconsLib.sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold text-base-content tracking-tight">
                  Get {freeCreditsAmount.toLocaleString()} Free Credits on Signup
                </span>
                <span className="al-chip text-primary-light! py-0.5! px-2.5! text-xs!">
                  ~{freeMinutesSummary} est.
                </span>
              </div>
              <p className="text-xs sm:text-sm text-base-content/75">
                Try live transcription, AI summaries, and AI chat with no credit
                card required.
              </p>
            </div>
          </div>

          <Button
            variant={ButtonVariants.PRIMARY}
            size={ComponentSizes.SM}
            onClick={openApp}
            className="al-neu-btn-primary shrink-0 rounded-full! px-5! py-2.5!"
          >
            Start with {freeCreditsAmount.toLocaleString()} credits
            <iconsLib.arrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      )}

      {/* Month & Year plans */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {SUBSCRIPTION_PLANS.map(renderPlanCard)}
      </div>

      {/* Transparent Credit Breakdown + Payment Methods */}
      <div className="mt-6 al-surface rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 al-reveal">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-primary">
            Usage-based billing — pay only for actual audio &amp; AI tokens
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            {USAGE_BREAKDOWN.map((item) => (
              <div
                key={item.label}
                className="al-neu-inset rounded-xl px-3.5 py-2 text-xs"
              >
                <span className="font-bold text-base-content">
                  {item.label}:{" "}
                </span>
                <span className="font-bold text-primary">{item.estimate}</span>
                <span className="text-base-content/60"> · {item.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {PAYMENT_METHODS.map((method) => (
            <span
              key={method}
              className="al-chip py-1! px-3! text-[11px]!"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPreviewSection;
