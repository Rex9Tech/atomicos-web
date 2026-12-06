// src/modules/landing/components/SupportCta.tsx

import React, { useState } from "react";
import AppRoutes from "../../../AppRoutes";
import { iconsLib } from "../../../assets";
import {
  Button,
  ButtonVariants,
  ComponentSizes,
  RatingSlider,
} from "../../../design";
import { api } from "../../../services/api.service";
import { FEEDBACK_RATINGS } from "../../feedback/constants";
import { LANDING_DATA } from "../constants";

interface IFeedbackSubmitResponse {
  status?: {
    success?: boolean;
    message?: string;
    error?: string;
  };
}

export const SupportCta: React.FC<{ id?: string }> = ({ id = "Support" }) => {
  const [rating, setRating] = useState<number>(FEEDBACK_RATINGS.DEFAULT);
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedContent = content.trim();

    if (rating < FEEDBACK_RATINGS.MIN || rating > FEEDBACK_RATINGS.MAX) {
      setErrorMessage("Please select a rating.");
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
            rating,
            page:
              typeof window !== "undefined" ? window.location.pathname : "/",
            browser:
              typeof navigator !== "undefined" ? navigator.userAgent : "",
            metadata: {
              source: "landing_feedback_cta",
            },
          },
        },
      );

      const body = response.data as unknown as IFeedbackSubmitResponse;
      if (body?.status?.success) {
        setSuccessMessage(
          body.status.message ||
            "Thank you for sharing your feedback with AtomicOS!",
        );

        setEmail("");
        setContent("");
        setRating(FEEDBACK_RATINGS.DEFAULT);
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
            Need help? Email{" "}
            <a
              href={`mailto:${LANDING_DATA.supportEmail}`}
              className="text-primary hover:underline font-semibold"
            >
              {LANDING_DATA.supportEmail}
            </a>{" "}
            anytime — or share your feedback below.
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
            {/* Experience Rating (1–10) */}
            <div className="rounded-2xl border border-glass-border bg-base-100/40 px-4 py-4">
              <RatingSlider
                value={rating}
                onChange={setRating}
                min={FEEDBACK_RATINGS.MIN}
                max={FEEDBACK_RATINGS.MAX}
                label="Rate your experience (1 - 10):"
              />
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
                {submitting ? "Submitting..." : "Submit Feedback"}
                {!submitting && <iconsLib.arrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </form>
        )}

        <p className="text-xs text-base-content/60 max-w-lg mx-auto">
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
