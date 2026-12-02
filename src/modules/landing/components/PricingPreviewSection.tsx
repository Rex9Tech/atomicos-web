// src/modules/landing/components/PricingPreviewSection.tsx

import React from "react";
import { iconsLib } from "../../../assets";
import { Button, ButtonVariants, ComponentSizes } from "../../../design";
import { useOpenApp, usePublicSettings } from "../helpers";

interface IPlanTier {
  id: string;
  name: string;
  priceUsd: string;
  credits: string;
  minutes: string;
  tagline: string;
  popular?: boolean;
  perks: string[];
}

const MONTHLY_PLANS: IPlanTier[] = [
  {
    id: "basic",
    name: "Basic",
    priceUsd: "$15",
    credits: "150 Credits",
    minutes: "1,500 Minutes (~25 Hours)",
    tagline: "For individuals capturing weekly meetings and notes",
    perks: [
      "150 Customer Credits every month",
      "~25 hours of meetings (1 Credit = 10 min)",
      "Live transcription, AI summaries & AI chat",
      "Google Calendar sync & reminders",
      "English & Burmese speech and interface",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    priceUsd: "$30",
    credits: "400 Credits",
    minutes: "4,000 Minutes (~66.7 Hours)",
    tagline: "Best value for daily meetings, founders & consultants",
    popular: true,
    perks: [
      "400 Customer Credits every month",
      "~66.7 hours of meetings (1 Credit = 10 min)",
      "Pay only for the AI services you actually use",
      "Cross-meeting Molecules & instant AI answers",
      "Priority processing & full data export",
    ],
  },
  {
    id: "business",
    name: "Business",
    priceUsd: "$60",
    credits: "1,000 Credits",
    minutes: "10,000 Minutes (~166.7 Hours)",
    tagline: "Built for heavy meeting schedules & power teams",
    perks: [
      "1,000 Customer Credits every month",
      "~166.7 hours of meetings (~5 hrs/day)",
      "Flexible usage across transcription, summaries & chat",
      "Unlimited notes, files, and Molecules",
      "Pay in USD via Stripe or MMK via MMQR",
    ],
  },
];

const USAGE_BREAKDOWN = [
  {
    label: "Transcription",
    estimate: "~2.5 Credits",
    detail: "Based on recording duration",
  },
  {
    label: "AI Summary",
    estimate: "~1 Credit",
    detail: "Based on input & output tokens",
  },
  {
    label: "AI Chat (10 Qs)",
    estimate: "~2.5 Credits",
    detail: "Only charged when you chat",
  },
];

const PAYMENT_METHODS = ["Stripe (USD)", "MMQR (MMK)", "KBZPay", "WavePay", "AyaPay"];

export const PricingPreviewSection: React.FC<{ id?: string }> = ({
  id = "Pricing",
}) => {
  const openApp = useOpenApp();
  const { hasFreeCreditsPromo, freeCreditsAmount } = usePublicSettings();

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
          Flexible monthly plans. Pay only for what you use.
        </h2>
        <p className="text-sm sm:text-base text-base-content/70 leading-relaxed">
          {hasFreeCreditsPromo ? (
            <>
              New users start with{" "}
              <span className="text-primary font-bold">
                {freeCreditsAmount.toLocaleString()} free credits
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

      {/* 3 Monthly Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {MONTHLY_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-2xl p-6 sm:p-7 flex flex-col gap-5 al-reveal transition-transform duration-200 hover:-translate-y-0.5 ${
              plan.popular
                ? "al-bento-a border-2 border-primary/50 shadow-[0_10px_40px_rgba(var(--color-primary-rgb),0.16)]"
                : "al-surface al-surface-hover"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold tracking-tight">
                  {plan.name}
                </h3>
                <p className="text-xs text-base-content/65 mt-1">
                  {plan.tagline}
                </p>
              </div>
              {plan.popular && (
                <span className="al-chip text-primary! shrink-0">
                  Most popular
                </span>
              )}
            </div>

            <div className="space-y-1.5 border-y border-glass-border py-4">
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold tracking-tight text-base-content">
                  {plan.priceUsd}
                </span>
                <span className="text-sm text-base-content/60">/month</span>
              </div>
              <div className="text-sm font-bold text-primary">
                {plan.credits}
              </div>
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
                    ? "rounded-full! bg-primary! border-primary! text-primary-content! font-bold shadow-[0_6px_26px_rgba(var(--color-primary-rgb),0.28)] hover:bg-primary-dark! hover:border-primary-dark! hover:text-white!"
                    : "rounded-full! bg-glass-card! border! border-glass-border! font-semibold hover:bg-glass-card-hover! hover:border-glass-border-hover!"
                }
              >
                {hasFreeCreditsPromo
                  ? `Start free, upgrade to ${plan.name}`
                  : `Get ${plan.name}`}
                <iconsLib.arrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Transparent Credit Breakdown + Payment Methods */}
      <div className="mt-6 al-surface rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 al-reveal">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-primary">
            Standard 60-Minute Meeting ≈ 6 Credits (1 Credit = 10 Minutes)
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            {USAGE_BREAKDOWN.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-glass-border bg-glass-card px-3.5 py-2 text-xs"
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
              className="rounded-full border border-glass-border bg-glass-card px-3 py-1 text-[11px] font-semibold text-base-content/80"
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
