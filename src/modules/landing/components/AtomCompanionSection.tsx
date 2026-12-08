// src/modules/landing/components/AtomCompanionSection.tsx

import React, { useState } from "react";
import { brand, iconsLib } from "../../../assets";

interface ICompanionMoment {
  id: string;
  label: string;
  subtitle: string;
  quote: string;
  icon: keyof typeof iconsLib;
  image: { src: string; alt: string; title: string };
}

const TRAIT_PILLS: Array<{
  label: string;
  icon: keyof typeof iconsLib;
}> = [
  { label: "Listens", icon: "microphone" },
  { label: "Connects", icon: "sparkles" },
  { label: "Decides", icon: "check" },
];

const COMPANION_MOMENTS: ICompanionMoment[] = [
  {
    id: "meeting",
    label: "Meeting",
    subtitle: "Capturing & understanding",
    quote: "I am listening live so you can stay present in the room.",
    icon: "microphone",
    image: brand.atomMomentMeeting,
  },
  {
    id: "summarize",
    label: "Summarize",
    subtitle: "Turn talks into clear notes",
    quote: "Transcript, key points, and bilingual summary saved in seconds.",
    icon: "document",
    image: brand.atomMomentSummarize,
  },
  {
    id: "connect",
    label: "Connect",
    subtitle: "Link ideas across notes",
    quote: "I remember every neuron so past context finds you fast.",
    icon: "sparkles",
    image: brand.atomMomentConnect,
  },
  {
    id: "decide",
    label: "Decide",
    subtitle: "Turn insights into action",
    quote: "Owners, deadlines, and next steps ready before the call ends.",
    icon: "check",
    image: brand.atomMomentDecide,
  },
];

export const AtomCompanionSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(COMPANION_MOMENTS[0].id);

  const activeMoment =
    COMPANION_MOMENTS.find((moment) => moment.id === selectedId) ??
    COMPANION_MOMENTS[0];

  return (
    <section
      id="Companion"
      aria-labelledby="atom-companion-heading"
      className="py-10 sm:py-14 scroll-mt-24"
    >
      <div className="al-bento-a rounded-3xl p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Atom Hero Stage */}
          <div className="lg:col-span-5">
            <div className="al-atom-stage p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 pb-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-base-100/80 px-3 py-1 border border-primary/25">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[11px] font-bold tracking-wider uppercase text-primary-light">
                    Atom Online
                  </span>
                </div>
                <span className="text-[11px] font-mono text-base-content/55">
                  {activeMoment.label} mode
                </span>
              </div>

              <div className="flex items-center justify-center py-2">
                <img
                  src={brand.atomMascotHero.src}
                  alt={brand.atomMascotHero.alt}
                  width={299}
                  height={420}
                  loading="lazy"
                  decoding="async"
                  className="al-atom-float w-full max-w-72 h-auto object-contain drop-shadow-[0_18px_36px_rgba(34,197,94,0.22)]"
                />
              </div>

              <div className="al-surface mt-3 rounded-2xl px-4 py-3 flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary-light">
                  <iconsLib.sparkles className="w-3.5 h-3.5" />
                </span>
                <p className="text-xs sm:text-[13px] leading-relaxed text-base-content/90 font-medium">
                  &ldquo;{activeMoment.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right: Story + Interactive In-App Moments */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-primary-light">
                Atomic Note Companion
              </p>
              <h2
                id="atom-companion-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1]"
              >
                Meet Atom.{" "}
                <span className="text-primary-light">
                  Small in size, sharp on recall.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-base-content/75 leading-relaxed max-w-[54ch]">
                Your quiet AI meeting and knowledge companion. Atom listens
                without getting in the way, links ideas across your notes, and
                surfaces clear decisions the moment you ask.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {TRAIT_PILLS.map((pill) => {
                  const Icon = iconsLib[pill.icon] || iconsLib.sparkles;
                  return (
                    <span
                      key={pill.label}
                      className="al-surface inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-base-content/90"
                    >
                      <Icon className="w-3.5 h-3.5 text-primary-light shrink-0" />
                      <span>{pill.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-widest text-base-content/60">
                In-App Moments
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {COMPANION_MOMENTS.map((moment) => {
                  const isActive = moment.id === activeMoment.id;
                  const Icon = iconsLib[moment.icon] || iconsLib.cube;
                  return (
                    <button
                      key={moment.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedId(moment.id)}
                      className={`text-left rounded-2xl p-3 flex items-center gap-3.5 cursor-pointer transition-all duration-200 ${
                        isActive
                          ? "al-bento-a ring-1 ring-primary/45"
                          : "al-surface al-surface-hover"
                      }`}
                    >
                      <img
                        src={moment.image.src}
                        alt={moment.image.alt}
                        width={200}
                        height={138}
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-14 object-contain shrink-0 drop-shadow-[0_6px_14px_rgba(34,197,94,0.22)]"
                      />
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <Icon
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActive
                                ? "text-primary-light"
                                : "text-base-content/60"
                            }`}
                          />
                          <span className="text-sm font-bold text-base-content truncate">
                            {moment.label}
                          </span>
                        </div>
                        <p className="text-xs text-base-content/70 leading-snug">
                          {moment.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AtomCompanionSection;
