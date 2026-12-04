// src/modules/landing/components/HeroSection.tsx

import React, { useState } from "react";
import { iconsLib } from "../../../assets";
import { Button, ButtonVariants, ComponentSizes } from "../../../design";
import { useOpenApp, usePublicSettings } from "../helpers";
import { StoreBadges } from "./StoreBadges";

const TURNS = [
  {
    speaker: "Speaker 1",
    tone: "1",
    text: "Okay team — the pricing experiment closed with a 12% lift.",
  },
  {
    speaker: "Speaker 2",
    tone: "2",
    text: "Great. Let's ship the annual plan at eight dollars a month.",
  },
  {
    speaker: "Speaker 3",
    tone: "3",
    text: "I'll draft the changelog entry and brief support by Friday.",
  },
];

const SUMMARY_POINTS = [
  "Annual plan at $8/mo approved",
  "Changelog + support handoff assigned",
  "Follow-up review on Friday",
];

interface IDemoPrompt {
  id: string;
  label: string;
  question: string;
  answer: string;
}

const DEMO_PROMPTS: IDemoPrompt[] = [
  {
    id: "decisions",
    label: "What was decided?",
    question: "What was decided in this sync?",
    answer: "Annual plan at $8/mo approved after a 12% lift — shipping Friday.",
  },
  {
    id: "actions",
    label: "Action items",
    question: "Who owns the next steps?",
    answer: "Speaker 3 owns the changelog draft and support briefing by Friday.",
  },
  {
    id: "followup",
    label: "Follow-up email",
    question: "Draft a 1-line team update",
    answer: "Hi team — we're launching the $8/mo annual plan Friday; changelog & support brief coming shortly.",
  },
];

/**
 * Interactive hero product preview: visitors can click real sample prompts
 * to experience how AtomicOS turns a live meeting into instant answers.
 */
const ProductShowcase: React.FC = () => {
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    DEMO_PROMPTS[0].id,
  );
  const activePrompt =
    DEMO_PROMPTS.find((item) => item.id === selectedPromptId) ?? DEMO_PROMPTS[0];

  return (
    <div className="relative flex items-center justify-center py-7 sm:py-4">
      <div className="al-hero-glow" aria-hidden="true" />

      <div className="al-shot-frame">
        <div className="al-shot">
          {/* Window chrome */}
          <div className="al-shot-bar">
            <div className="flex items-center gap-2">
              <span className="al-shot-dot" />
              <span className="al-shot-dot" />
              <span className="al-shot-dot" />
              <span className="ml-2 text-[11.5px] font-bold tracking-wide text-base-content/75">
                AtomicOS
              </span>
            </div>
            <span className="al-live-pill">
              <span className="al-live-dot" />
              Live · 12:48
            </span>
          </div>

          <div className="al-shot-body">
            {/* Meeting header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[13.5px] font-bold">
                <span className="al-shot-icon">
                  <iconsLib.microphone className="w-3.5 h-3.5" />
                </span>
                Weekly product sync
              </div>
              <div className="al-wave" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            {/* Speaker-labelled transcript */}
            <div className="mt-4 space-y-3">
              {TURNS.map((turn) => (
                <div key={turn.text} className="flex items-start gap-2.5">
                  <span className={`al-speaker al-speaker-${turn.tone}`}>
                    {turn.speaker}
                  </span>
                  <p className="text-[13.5px] leading-relaxed text-base-content/95">
                    {turn.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Summary card */}
            <div className="al-shot-summary">
              <div className="flex items-center gap-2">
                <iconsLib.sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-primary">
                  Summary ready
                </span>
              </div>
              <ul className="mt-2 space-y-1.5">
                {SUMMARY_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-[12.5px] text-base-content/90"
                  >
                    <iconsLib.check className="mt-[1px] w-3 h-3 shrink-0 text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Ask-anything demo */}
            <div className="al-ask-row">
              <div className="flex flex-wrap gap-1.5 mb-2">
                {DEMO_PROMPTS.map((item) => {
                  const active = item.id === activePrompt.id;
                  return (
                    <Button
                      key={item.id}
                      variant={
                        active
                          ? ButtonVariants.PRIMARY
                          : ButtonVariants.TERTIARY
                      }
                      size={ComponentSizes.XS}
                      onClick={() => setSelectedPromptId(item.id)}
                      className={
                        active
                          ? "rounded-full! px-2.5! py-1! text-[11px]! font-bold bg-primary! border-primary! text-primary-content!"
                          : "rounded-full! px-2.5! py-1! text-[11px]! font-medium bg-glass-card! border! border-glass-border! text-base-content/75! hover:border-glass-border-hover!"
                      }
                    >
                      {item.label}
                    </Button>
                  );
                })}
              </div>

              <div className="al-ask-input">
                <iconsLib.sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="text-[12px] text-base-content/85 truncate">
                  {activePrompt.question}
                </span>
                <span className="al-send shrink-0">
                  <iconsLib.arrowRight className="w-3 h-3" />
                </span>
              </div>
              <div className="al-ask-answer">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-primary">
                  Instant Answer
                </span>
                <p className="mt-0.5 text-[12.5px] leading-snug text-base-content/95">
                  {activePrompt.answer}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating status chips — kept off the screenshot content */}
        <div className="al-hero-chip al-hero-chip-a al-float" aria-hidden="true">
          <iconsLib.userGroup className="h-3.5 w-3.5 text-primary" />
          3 speakers detected
        </div>

        <div
          className="al-hero-chip al-hero-chip-b al-float-slow"
          style={{ animationDelay: "1.2s" }}
          aria-hidden="true"
        >
          <iconsLib.cube className="h-3.5 w-3.5 text-primary" />
          Saved to Product Neuron
        </div>
      </div>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const openApp = useOpenApp();
  const {
    hasFreeCreditsPromo,
    freeCreditsAmount,
    freeMinutesAmount,
    freeMinutesSummary,
  } = usePublicSettings();

  const trustSignals = hasFreeCreditsPromo
    ? [
        `${freeCreditsAmount.toLocaleString()} free credits (${freeMinutesAmount.toLocaleString()} mins) on signup`,
        "No credit card required",
        "English & Burmese",
        "Google Calendar sync",
      ]
    : [
        "Instant workspace setup",
        "No credit card required",
        "English & Burmese",
        "Google Calendar sync",
      ];

  return (
    <section
      id="Home"
      className="relative scroll-mt-24 pt-12 sm:pt-18 pb-10 sm:pb-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Copy */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-6">
          <div className="al-enter flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <div className="al-chip">
              <iconsLib.sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold tracking-[0.14em] uppercase">
                AI Meeting &amp; Knowledge Workspace
              </span>
            </div>
            {hasFreeCreditsPromo && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/35 px-3 py-1 text-xs font-bold text-primary">
                <span>🎁</span>
                <span>
                  {freeCreditsAmount.toLocaleString()} free credits ·{" "}
                  {freeMinutesSummary} free
                </span>
              </span>
            )}
          </div>

          <h1 className="al-enter al-enter-delay-1 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
            Turn every meeting into{" "}
            <span className="text-primary">decisions &amp; answers.</span>
          </h1>

          <p className="al-enter al-enter-delay-2 text-base sm:text-lg text-base-content/75 leading-relaxed max-w-[52ch] mx-auto lg:mx-0">
            Record live meetings, notes, and files as searchable{" "}
            <strong className="text-base-content font-semibold">atoms</strong>,
            group them into{" "}
            <strong className="text-base-content font-semibold">
              neurons
            </strong>
            , and ask AI anything — in English or Burmese.
          </p>

          <div className="al-enter al-enter-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
            <Button
              variant={ButtonVariants.PRIMARY}
              size={ComponentSizes.LG}
              onClick={openApp}
              className="w-full sm:w-auto rounded-full! bg-primary! border-primary! text-primary-content! font-bold px-7! shadow-[0_6px_30px_rgba(var(--color-primary-rgb),0.3)] hover:bg-primary-dark! hover:border-primary-dark! hover:text-white!"
            >
              {hasFreeCreditsPromo ? (
                <span className="inline-flex items-center gap-2">
                  <span>
                    Claim {freeCreditsAmount.toLocaleString()} free credits
                  </span>
                  <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-extrabold">
                    {freeMinutesAmount.toLocaleString()} mins
                  </span>
                </span>
              ) : (
                "Start free now"
              )}
              <iconsLib.arrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button
              href="#HowItWorks"
              variant={ButtonVariants.TERTIARY}
              size={ComponentSizes.LG}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("HowItWorks")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto rounded-full! bg-glass-card! border! border-glass-border! font-semibold px-7! hover:bg-glass-card-hover! hover:border-glass-border-hover!"
            >
              See how it works
            </Button>
          </div>

          {/* App Store & Google Play frosted-glass pill badges */}
          <StoreBadges
            size="md"
            className="al-enter al-enter-delay-3 justify-center lg:justify-start pt-1"
          />

          {/* Friction-reducing trust strip */}
          <div className="al-enter al-enter-delay-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 pt-1 text-xs text-base-content/70">
            {trustSignals.map((signal) => (
              <span key={signal} className="inline-flex items-center gap-1.5">
                <iconsLib.check className="w-3.5 h-3.5 text-primary shrink-0" />
                {signal}
              </span>
            ))}
          </div>
        </div>

        {/* Visual: interactive product preview */}
        <div className="lg:col-span-6">
          <ProductShowcase />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
