// src/modules/landing/components/SupportCta.tsx

import React, { useState } from "react";
import AppRoutes from "../../../AppRoutes";
import { iconsLib } from "../../../assets";
import { Button, ButtonVariants, ComponentSizes } from "../../../design";
import { api } from "../../../services/api.service";
import { LANDING_DATA } from "../constants";
import { usePublicSettings } from "../helpers";

interface IFeedbackSubmitResponse {
  status?: {
    success?: boolean;
    message?: string;
    error?: string;
  };
  meta?: {
    reward_granted?: boolean;
    reward_credits?: number;
    reward_already_claimed?: boolean;
  };
}

export const SupportCta: React.FC<{ id?: string }> = ({ id = "Support" }) => {
  const {
    hasFeedbackReward,
    feedbackRewardCredits,
    feedbackRewardSummary,
  } = usePublicSettings();

  const [starRating, setStarRating] = useState<number>(5);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const activeStars = hoveredStar ?? starRating;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedContent = content.trim();

    if (starRating < 1 || starRating > 5) {
      setErrorMessage("Please select a star rating.");
      return;
    }
    if (!trimmedEmail) {
      setErrorMessage("Please enter your AtomicOS account email.");
      return;
    }
    if (!trimmedContent) {
      setErrorMessage("Please share your feedback before submitting.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await api.post<IFeedbackSubmitResponse>(
        AppRoutes.server.protected.FEEDBACKS,
        {
          feedback: {
            email: trimmedEmail,
            content: trimmedContent,
            rating: starRating * 2, // Map 1–5 stars to Core's 1–10 scale
            page:
              typeof window !== "undefined" ? window.location.pathname : "/",
            browser:
              typeof navigator !== "undefined" ? navigator.userAgent : "",
            metadata: {
              source: "landing_feedback_cta",
              star_rating: starRating,
            },
          },
        },
      );

      const body = response.data as unknown as IFeedbackSubmitResponse;
      if (body?.status?.success) {
        const rewardGranted = body?.meta?.reward_granted === true;
        const rewardCredits = Number(body?.meta?.reward_credits ?? 0);
        const alreadyClaimed = body?.meta?.reward_already_claimed === true;

        if (rewardGranted && rewardCredits > 0) {
          setSuccessMessage(
            `Thank you! ${rewardCredits.toLocaleString()} free credits have been added to your AtomicOS account.`,
          );
        } else if (alreadyClaimed) {
          setSuccessMessage(
            "Thank you for your feedback! (You have already claimed your feedback bonus credits.)",
          );
        } else {
          setSuccessMessage(
            body.status.message ||
              "Thank you for sharing your feedback with AtomicOS!",
          );
        }

        setEmail("");
        setContent("");
        setStarRating(5);
      } else {
        setErrorMessage(
          body?.status?.error ||
            body?.status?.message ||
            "Could not submit feedback. Please try again.",
        );
      }
    } catch {
      setErrorMessage("Could not submit feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id={id} className="py-12 sm:py-16 scroll-mt-24">
      <div className="al-bento-a border border-glass-border rounded-3xl px-6 py-12 sm:px-10 sm:py-16 text-center space-y-6 al-reveal">
        <div className="space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Share Your Atomic
            <span className="text-primary">OS</span> Experience
          </h2>
          <p className="text-sm sm:text-base text-base-content/75 leading-relaxed">
            {hasFeedbackReward ? (
              <>
                Get{" "}
                <span className="inline-block text-2xl sm:text-3xl font-extrabold text-primary align-baseline mx-1">
                  {feedbackRewardCredits.toLocaleString()}
                </span>{" "}
                free credits{" "}
                <span className="inline-flex items-center rounded-full bg-primary/15 border border-primary/35 px-2.5 py-0.5 text-xs sm:text-sm font-bold text-primary align-middle mx-1">
                  {feedbackRewardSummary}
                </span>{" "}
                when you share your honest feedback about AtomicOS.
              </>
            ) : (
              "Tell us what you love or what we can improve — your feedback shapes AtomicOS."
            )}
          </p>
        </div>

        {successMessage ? (
          <div className="max-w-xl mx-auto rounded-2xl border border-primary/40 bg-primary/10 px-6 py-6 space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
              <iconsLib.check className="w-6 h-6" />
            </div>
            <p className="text-base font-semibold text-base-content">
              {successMessage}
            </p>
            <div>
              <Button
                variant={ButtonVariants.TERTIARY}
                size={ComponentSizes.SM}
                onClick={() => setSuccessMessage("")}
                className="rounded-full! bg-glass-card! border! border-glass-border! font-semibold px-5!"
              >
                Send another feedback
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto space-y-5 pt-1 text-left"
          >
            {/* Star Rating (1–5, novalearn.now style) */}
            <div className="text-center space-y-2.5">
              <label className="block text-sm font-semibold text-base-content/85">
                Rate your experience:
              </label>
              <div
                className="inline-flex items-center justify-center gap-2"
                onMouseLeave={() => setHoveredStar(null)}
              >
                {[1, 2, 3, 4, 5].map((value) => {
                  const isFilled = value <= activeStars;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setStarRating(value)}
                      onMouseEnter={() => setHoveredStar(value)}
                      aria-label={`Rate ${value} out of 5 stars`}
                      className="p-1 transition-transform duration-150 hover:scale-115 focus:outline-none cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className={`w-8 h-8 sm:w-9 sm:h-9 transition-colors duration-150 ${
                          isFilled
                            ? "text-primary fill-primary drop-shadow-[0_0_10px_rgba(var(--color-primary-rgb),0.45)]"
                            : "text-base-content/25 fill-base-content/15"
                        }`}
                      >
                        <path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Email Input */}
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your AtomicOS account email"
                className="w-full rounded-xl border border-glass-border bg-base-100/60 px-4 py-3.5 text-sm sm:text-base text-base-content placeholder:text-base-content/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all"
              />
            </div>

            {/* Feedback Textarea */}
            <div>
              <textarea
                rows={5}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your experience with AtomicOS..."
                className="w-full rounded-xl border border-glass-border bg-base-100/60 px-4 py-3.5 text-sm sm:text-base text-base-content placeholder:text-base-content/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all resize-y"
              />
            </div>

            {errorMessage && (
              <p className="text-xs sm:text-sm text-error text-center font-medium">
                {errorMessage}
              </p>
            )}

            {/* Submit Button */}
            <div className="pt-1 flex justify-center">
              <Button
                type="submit"
                variant={ButtonVariants.PRIMARY}
                size={ComponentSizes.LG}
                disabled={submitting}
                className="w-full sm:w-auto rounded-full! bg-primary! border-primary! text-primary-content! font-bold px-8! shadow-[0_6px_30px_rgba(var(--color-primary-rgb),0.32)] hover:bg-primary-dark! hover:border-primary-dark! hover:text-white!"
              >
                {submitting
                  ? "Submitting..."
                  : hasFeedbackReward
                    ? `Submit Feedback & Claim ${feedbackRewardCredits.toLocaleString()} Credits`
                    : "Submit Feedback"}
                {!submitting && <iconsLib.arrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </form>
        )}

        <p className="text-xs text-base-content/60 max-w-lg mx-auto">
          {hasFeedbackReward
            ? `Use the email registered on your AtomicOS account to receive ${feedbackRewardCredits.toLocaleString()} free credits (one-time reward per account). `
            : ""}
          Need help?{" "}
          <a
            href={`mailto:${LANDING_DATA.supportEmail}`}
            className="text-primary hover:underline font-medium"
          >
            {LANDING_DATA.supportEmail}
          </a>
        </p>
      </div>
    </section>
  );
};

export default SupportCta;
