// src/modules/landing/components/FeedbackSection.tsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppRoutes from "../../../AppRoutes";
import { iconsLib } from "../../../assets";
import { useAuth } from "../../../contexts";
import {
  Button,
  ButtonVariants,
  ComponentSizes,
} from "../../../design";
import { DialogAuthSteps } from "../../auth";
import {
  FeedbackController,
  FeedbackDialog,
  type IFeedback,
} from "../../feedback";

function getAuthorInitials(name?: string | null): string {
  if (!name || !name.trim()) return "A";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatFeedbackDate(value?: string): string {
  if (!value) return "";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatCategoryLabel(category?: string): string {
  if (!category) return "Feedback";
  return category
    .replace(/_/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export const FeedbackSection: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [feedbacks, setFeedbacks] = useState<IFeedback[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [openAfterAuth, setOpenAfterAuth] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    const loadFeatured = async () => {
      setIsLoading(true);
      const items = await FeedbackController.getFeaturedFeedbacks(6);
      if (!active) return;

      setFeedbacks(items);
      setIsLoading(false);
    };

    void loadFeatured();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (openAfterAuth && isAuthenticated) {
      setOpenAfterAuth(false);
      setIsDialogOpen(true);
    }
  }, [isAuthenticated, openAfterAuth]);

  const handleGiveFeedbackClick = () => {
    if (isAuthenticated) {
      setIsDialogOpen(true);
    } else {
      setOpenAfterAuth(true);
      navigate(AppRoutes.buildDialogUrl(DialogAuthSteps.INITIAL));
    }
  };

  return (
    <section
      id="Feedback"
      className="py-14 sm:py-20 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <div className="al-chip inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase text-primary mb-4">
            <iconsLib.feedback className="w-3.5 h-3.5" />
            <span>Community Feedback</span>
          </div>
          <h2 className="font-primary text-3xl sm:text-4xl font-bold tracking-tight text-base-content">
            What teams are saying about Atomic
            <span className="text-primary">OS</span>
          </h2>
          <p className="mt-3 text-base text-base-content/70 leading-relaxed">
            Real feedback from verified users. Sign in to share your experience
            — standout notes are featured right here.
          </p>
        </div>

        <div className="shrink-0">
          <Button
            variant={ButtonVariants.PRIMARY}
            size={ComponentSizes.MD}
            onClick={handleGiveFeedbackClick}
            className="bg-primary! border-primary! text-primary-content! font-bold hover:bg-primary-dark! hover:border-primary-dark! hover:text-white! shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.28)]"
          >
            <iconsLib.feedback className="w-4 h-4" />
            <span>
              {isAuthenticated ? "Give feedback" : "Sign in to give feedback"}
            </span>
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="al-surface rounded-2xl p-6 space-y-4 animate-pulse"
            >
              <div className="h-4 w-24 rounded bg-base-content/10" />
              <div className="space-y-2">
                <div className="h-3.5 w-full rounded bg-base-content/10" />
                <div className="h-3.5 w-5/6 rounded bg-base-content/10" />
                <div className="h-3.5 w-2/3 rounded bg-base-content/10" />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <div className="h-9 w-9 rounded-full bg-base-content/10" />
                <div className="h-3.5 w-28 rounded bg-base-content/10" />
              </div>
            </div>
          ))}
        </div>
      ) : feedbacks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {feedbacks.map((item) => {
            const authorName = item.user_name?.trim() || "AtomicOS User";
            const dateLabel = formatFeedbackDate(item.created_at);

            return (
              <article
                key={item.id}
                className="al-surface rounded-2xl p-6 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    {typeof item.rating === "number" && item.rating > 0 ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-warning/15 border border-warning/30 px-2.5 py-0.5 text-xs font-semibold text-warning">
                        <span aria-hidden="true">★</span>
                        <span>{item.rating}/10</span>
                      </span>
                    ) : (
                      <span />
                    )}

                    <span className="rounded-full bg-base-content/5 border border-glass-border px-2.5 py-0.5 text-[11px] font-medium text-base-content/65">
                      {formatCategoryLabel(item.category)}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-base-content/90 whitespace-pre-line">
                    &ldquo;{item.content}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-glass-border">
                  <div className="h-9 w-9 rounded-full bg-primary/15 border border-primary/30 text-primary flex items-center justify-center text-xs font-bold shrink-0">
                    {getAuthorInitials(authorName)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-base-content truncate">
                      {authorName}
                    </div>
                    {dateLabel && (
                      <div className="text-xs text-base-content/55">
                        {dateLabel}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="al-surface rounded-2xl p-8 sm:p-10 text-center max-w-2xl mx-auto space-y-4">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-primary/15 border border-primary/25 text-primary flex items-center justify-center">
            <iconsLib.feedback className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-base-content">
            Be the first to share your experience
          </h3>
          <p className="text-sm sm:text-base text-base-content/70 max-w-md mx-auto">
            Using AtomicOS for your meetings and voice notes? Tell us what
            works best and what you&apos;d like to see next.
          </p>
          <div className="pt-1">
            <Button
              variant={ButtonVariants.SECONDARY}
              size={ComponentSizes.MD}
              onClick={handleGiveFeedbackClick}
            >
              {isAuthenticated ? "Write feedback" : "Sign in to write feedback"}
            </Button>
          </div>
        </div>
      )}

      {isAuthenticated && (
        <FeedbackDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
        />
      )}
    </section>
  );
};

export default FeedbackSection;
