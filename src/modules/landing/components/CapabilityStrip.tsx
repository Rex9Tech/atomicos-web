// src/modules/landing/components/CapabilityStrip.tsx

import React from "react";
import { iconsLib } from "../../../assets";

interface ICapability {
  icon: keyof typeof iconsLib;
  label: string;
  text: string;
}

const CAPABILITIES: ICapability[] = [
  {
    icon: "microphone",
    label: "Record & Transcribe",
    text: "Live English & Burmese speech turns into searchable text.",
  },
  {
    icon: "sparkles",
    label: "Instant Summaries",
    text: "Decisions, key points, and next steps ready when you stop.",
  },
  {
    icon: "cube",
    label: "Organize in Molecules",
    text: "Group related atoms by project, client, or team.",
  },
  {
    icon: "document",
    label: "Ask Across Everything",
    text: "Get grounded answers from one meeting or a whole molecule.",
  },
];

export const CapabilityStrip: React.FC = () => {
  return (
    <section className="py-8 sm:py-10">
      <div className="al-surface rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-glass-border/50">
        {CAPABILITIES.map((capability) => {
          const Icon = iconsLib[capability.icon] || iconsLib.cube;
          return (
            <div
              key={capability.label}
              className="flex items-start gap-3.5 px-5 py-5 sm:py-6"
            >
              <div className="al-tile w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="font-bold text-sm tracking-wide">
                  {capability.label}
                </p>
                <p className="text-xs text-base-content/70 leading-relaxed">
                  {capability.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CapabilityStrip;
