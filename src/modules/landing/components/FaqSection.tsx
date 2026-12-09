// src/modules/landing/components/FaqSection.tsx

import React, { useState } from "react";
import { iconsLib } from "../../../assets";

export interface IFaqItem {
  question: string;
  answer: string;
}

export interface IFaqSectionProps {
  id?: string;
  className?: string;
}

export const GENERAL_FAQS: IFaqItem[] = [
  {
    question: "What is AtomicOS?",
    answer:
      "AtomicOS is an AI workspace for your notes, meetings, and files. You capture everything as atoms, organize them into neurons, and use AI to write, summarize, and answer questions across it all.",
  },
  {
    question: "What is an atom?",
    answer:
      "An atom is the core unit of AtomicOS. A note, an uploaded file, a recording, or a meeting all become atoms, each with a title, summary, neuron, and optional meeting date.",
  },
  {
    question: "What are neurons?",
    answer:
      "Neurons are how you organize atoms. Group them into neurons like Projects, Clients, or Teams, and keep every piece of context in the right place. Removing an atom from a neuron never deletes its content.",
  },
  {
    question: "Which AI models power AtomicOS?",
    answer:
      "AtomicOS routes each AI action across leading models, including Google Gemini and DeepSeek, choosing the best balance of speed and accuracy for live transcripts, summaries, and Q&A.",
  },
  {
    question: "Can AtomicOS transcribe meetings live?",
    answer:
      "Yes. Start a live session and AtomicOS streams speech to text in real time. When you finish, the transcript stays attached to the meeting atom, ready to search or summarize.",
  },
  {
    question: "Which languages does AtomicOS support?",
    answer:
      "The interface ships in English and Burmese today, with more languages on the way.",
  },
  {
    question: "How do credits work?",
    answer:
      "AI actions spend credits metered from real token and audio usage. New accounts start with free credits (configured live by AtomicOS), and monthly or yearly subscriptions unlock full capacity via Stripe (USD), App Store, Google Play, and MMQR wallets (KBZPay, WavePay, AyaPay).",
  },
  {
    question: "Is my data safe?",
    answer:
      "Sessions lock to one device per platform, tokens are revoked when you sign out, and you can delete your account and its files at any time from Settings.",
  },
  {
    question: "Where can I use AtomicOS?",
    answer:
      "AtomicOS is built for iOS and Android mobile devices. Download the app from the App Store or Google Play to get started.",
  },
];

export const FaqSection: React.FC<IFaqSectionProps> = ({
  id = "FAQ",
  className = "",
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const badgeText = "Questions, answered";
  const headingText = "Frequently asked questions";
  const descriptionText =
    "The essentials on atoms, neurons, AI, credits, and privacy.";

  return (
    <section
      id={id}
      className={`py-12 scroll-mt-24 space-y-8 font-primary ${className}`}
      aria-label={headingText}
    >
      <div className="text-center space-y-3 max-w-3xl mx-auto px-4 al-reveal">
        <div className="al-chip">
          <iconsLib.sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold tracking-wider uppercase">
            {badgeText}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
          {headingText}
        </h2>
        <p className="text-sm sm:text-base text-base-content/70">
          {descriptionText}
        </p>
      </div>

      {/* Accordion Questions */}
      <div className="space-y-3.5 max-w-4xl mx-auto px-4">
        {GENERAL_FAQS.map((faq, i) => (
          <div
            key={i}
            className="al-surface al-surface-hover rounded-2xl transition-all duration-300"
          >
            <button
              type="button"
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              className={`w-full flex items-center justify-between gap-4 py-4 px-6 text-left font-semibold text-sm sm:text-base text-base-content hover:text-primary-light transition-colors duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 ${
                activeFaq === i ? "rounded-t-2xl" : "rounded-2xl"
              }`}
              aria-expanded={activeFaq === i}
            >
              <span className="flex-1 min-w-0 text-left">{faq.question}</span>
              <iconsLib.chevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                  activeFaq === i
                    ? "rotate-180 text-primary"
                    : "text-base-content/50"
                }`}
              />
            </button>
            {activeFaq === i && (
              <div className="px-6 pb-5 pt-0 text-sm text-base-content/80 leading-relaxed font-primary">
                <div className="border-t border-base-content/10 pt-3.5">{faq.answer}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FaqSection;
