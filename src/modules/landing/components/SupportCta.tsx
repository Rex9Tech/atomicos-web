// src/modules/landing/components/SupportCta.tsx

import React from "react";
import { iconsLib } from "../../../assets";
import { Button, ButtonVariants, ComponentSizes } from "../../../design";
import { useOpenApp, usePublicSettings } from "../helpers";
import { LANDING_DATA } from "../constants";

export const SupportCta: React.FC<{ id?: string }> = ({ id = "Support" }) => {
  const openApp = useOpenApp();
  const { hasFreeCreditsPromo, freeCreditsAmount } = usePublicSettings();

  return (
    <section id={id} className="py-12 sm:py-16 scroll-mt-24">
      <div className="al-bento-a border border-glass-border rounded-3xl px-6 py-12 sm:py-16 text-center space-y-6 al-reveal">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {hasFreeCreditsPromo ? (
            <>
              Start your Atomic<span className="text-primary">OS</span>{" "}
              workspace today
            </>
          ) : (
            "Ready to stop taking manual meeting notes?"
          )}
        </h2>
        <p className="text-sm sm:text-base text-base-content/75 leading-relaxed max-w-[52ch] mx-auto">
          {hasFreeCreditsPromo ? (
            <>
              Get{" "}
              <span className="inline-block text-2xl sm:text-3xl font-extrabold text-primary align-baseline mx-1">
                {freeCreditsAmount.toLocaleString()}
              </span>{" "}
              free credits on signup to experience live recording, AI summaries,
              and instant answers across your meetings and notes.
            </>
          ) : (
            "Create your free workspace in 30 seconds. Capture your next meeting or note, and let AtomicOS turn it into decisions and answers."
          )}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant={ButtonVariants.PRIMARY}
            size={ComponentSizes.LG}
            onClick={openApp}
            className="w-full sm:w-auto rounded-full! bg-primary! border-primary! text-primary-content! font-bold px-7! shadow-[0_6px_30px_rgba(var(--color-primary-rgb),0.3)] hover:bg-primary-dark! hover:border-primary-dark! hover:text-white!"
          >
            {hasFreeCreditsPromo
              ? `Claim ${freeCreditsAmount.toLocaleString()} free credits`
              : "Start free now"}
            <iconsLib.arrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            href={`mailto:${LANDING_DATA.supportEmail}`}
            variant={ButtonVariants.TERTIARY}
            size={ComponentSizes.LG}
            className="w-full sm:w-auto rounded-full! bg-glass-card! border! border-glass-border! font-semibold px-7! hover:bg-glass-card-hover! hover:border-glass-border-hover!"
          >
            <iconsLib.mail className="w-4 h-4 mr-2" />
            Talk to us
          </Button>
        </div>
        <p className="text-xs text-base-content/60">
          {hasFreeCreditsPromo
            ? `${freeCreditsAmount.toLocaleString()} free credits included · No credit card required · Delete anytime`
            : "No credit card required · Delete anytime"}
        </p>
      </div>
    </section>
  );
};

export default SupportCta;
