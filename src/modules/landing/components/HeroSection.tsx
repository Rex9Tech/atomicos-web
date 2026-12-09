// src/modules/landing/components/HeroSection.tsx

import React, { useState } from "react";
import { brand, iconsLib } from "../../../assets";
import {
  Asset,
  Button,
  ButtonVariants,
  ComponentSizes,
} from "../../../design";
import { formatCredits } from "../../../helpers";
import { useOpenApp, usePublicSettings } from "../helpers";
import { NeuralCortexCanvas } from "./NeuralCortexCanvas";

interface IDemoPrompt {
  id: string;
  clusterId: string;
  label: string;
  question: string;
  answer: string;
}

const DEMO_PROMPTS: IDemoPrompt[] = [
  {
    id: "decisions",
    clusterId: "decisions",
    label: "What was decided?",
    question: "What was decided in this sync?",
    answer:
      "Annual plan at $20/mo approved after a 12% lift - shipping Friday.",
  },
  {
    id: "actions",
    clusterId: "actions",
    label: "Action items",
    question: "Who owns the next steps?",
    answer: "Maya owns the changelog draft and support briefing by Friday.",
  },
  {
    id: "meetings",
    clusterId: "meetings",
    label: "Live summary",
    question: "Summarize today's product sync",
    answer:
      "Monthly $25/mo and yearly $240/yr plans ready · English & Burmese notes synced.",
  },
];

/**
 * Sculpted Dark Neumorphic hero console housing the live 3D JARVIS Electric
 * Neural Cortex alongside interactive ask-anything synapse prompts.
 */
const ProductShowcase: React.FC = () => {
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    DEMO_PROMPTS[0].id,
  );
  const [pulseCount, setPulseCount] = useState<number>(1);

  const activePrompt =
    DEMO_PROMPTS.find((item) => item.id === selectedPromptId) ??
    DEMO_PROMPTS[0];

  const handleSelectPrompt = (prompt: IDemoPrompt) => {
    setSelectedPromptId(prompt.id);
    setPulseCount((prev) => prev + 1);
  };

  return (
    <div className="relative flex items-center justify-center py-4">
      <div className="al-hero-glow" aria-hidden="true" />

      <div className="al-shot-frame">
        <div className="al-shot">
          {/* Top 3D Electric Neural Cortex Viewport */}
          <NeuralCortexCanvas
            activeClusterId={activePrompt.clusterId}
            pulseTrigger={pulseCount}
          />

          {/* Bottom Recessed Neumorphic Prompt & Synapse Answer Console */}
          <div className="al-neu-inset mt-3.5 rounded-2xl p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {DEMO_PROMPTS.map((item) => {
                const active = item.id === activePrompt.id;
                return (
                  <Button
                    key={item.id}
                    variant={
                      active ? ButtonVariants.PRIMARY : ButtonVariants.TERTIARY
                    }
                    size={ComponentSizes.XS}
                    onClick={() => handleSelectPrompt(item)}
                    className={
                      active
                        ? "al-neu-btn-primary rounded-full! px-3! py-1! text-[11px]!"
                        : "al-neu-btn-clay rounded-full! px-3! py-1! text-[11px]!"
                    }
                  >
                    {item.label}
                  </Button>
                );
              })}
            </div>

            <div className="al-surface rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <iconsLib.sparkles className="w-4 h-4 text-primary shrink-0" />
                <span className="text-xs sm:text-[13px] text-base-content/90 truncate font-medium">
                  {activePrompt.question}
                </span>
              </div>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary shrink-0">
                <iconsLib.arrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="rounded-xl bg-primary/10 px-3.5 py-2.5 flex items-start gap-2.5">
              <Asset
                asset={brand.atomAvatar}
                showLoadingPlaceholder={false}
                width={32}
                height={32}
                decoding="async"
                className="w-8 h-8 rounded-full object-contain bg-primary/15 p-0.5 shrink-0 ring-1 ring-primary/40 mt-0.5"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-primary-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Atom · Neuron Match · Instant Answer</span>
                </div>
                <p className="mt-1 text-xs sm:text-[13px] leading-snug text-base-content/95">
                  {activePrompt.answer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const openApp = useOpenApp();
  const { hasFreeCreditsPromo, freeCreditsAmount, freeMinutesSummary } =
    usePublicSettings();

  const trustSignals = [
    "No credit card required",
    "English & Burmese",
    "Native iOS & Android calendar",
  ];

  return (
    <section
      id="Home"
      className="relative scroll-mt-24 pt-10 sm:pt-16 pb-10 sm:pb-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Copy */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-6">
          <div className="al-enter flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="al-neu-medallion shrink-0">
              <Asset
                asset={brand.mark}
                showLoadingPlaceholder={false}
                className="h-10 w-10 rounded-[14px] select-none"
              />
            </span>
            <div className="al-chip">
              <iconsLib.sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold tracking-[0.14em] uppercase">
                AI Meeting &amp; Knowledge Workspace
              </span>
            </div>
            {hasFreeCreditsPromo && (
              <span className="al-chip text-primary-light!">
                <span>
                  Includes {formatCredits(freeCreditsAmount)} free credits (~
                  {freeMinutesSummary} est.)
                </span>
              </span>
            )}
          </div>

          <h1 className="al-enter al-enter-delay-1 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
            Turn every meeting into{" "}
            <span className="text-primary">decisions &amp; answers.</span>
          </h1>

          <p className="al-enter al-enter-delay-2 text-base sm:text-lg text-base-content/80 leading-relaxed max-w-[52ch] mx-auto lg:mx-0">
            Capture live meetings, notes, and files as searchable{" "}
            <strong className="text-base-content font-semibold">atoms</strong>,
            wire them into firing{" "}
            <strong className="text-base-content font-semibold">neurons</strong>
            , and ask AI anything - in English or Burmese.
          </p>

          <div className="al-enter al-enter-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
            <Button
              variant={ButtonVariants.PRIMARY}
              size={ComponentSizes.LG}
              onClick={openApp}
              className="al-neu-btn-primary w-full sm:w-auto rounded-full! px-7!"
            >
              Start free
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
              className="al-neu-btn-clay w-full sm:w-auto rounded-full! px-7!"
            >
              See how it works
            </Button>
          </div>

          {/* Friction-reducing trust strip */}
          <div className="al-enter al-enter-delay-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 pt-1 text-xs text-base-content/75">
            {trustSignals.map((signal) => (
              <span key={signal} className="inline-flex items-center gap-1.5">
                <iconsLib.check className="w-3.5 h-3.5 text-primary shrink-0" />
                {signal}
              </span>
            ))}
          </div>
        </div>

        {/* Visual: interactive 3D JARVIS Electric Neural Cortex + Live Prompts */}
        <div className="lg:col-span-6">
          <ProductShowcase />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
