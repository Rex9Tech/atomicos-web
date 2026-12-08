// src/modules/shared_atom/pages/SharedAtomPage.tsx

import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import AppRoutes from "../../../AppRoutes";
import { brand, iconsLib } from "../../../assets";
import { useToast } from "../../../contexts";
import {
  Asset,
  Badge,
  Button,
  ButtonTypes,
  ButtonVariants,
  DateTime,
  TextLink,
} from "../../../design";
import { BadgeVariants, ComponentSizes } from "../../../design/constants";
import { AppLocales, t } from "../../../locales";
import "../../landing/styles/landing.css";
import { SharedMarkdown } from "../components/SharedMarkdown";
import { useSharedAtomController } from "../controllers/useSharedAtomController";

export const SharedAtomPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const { atom, isLoading } = useSharedAtomController(token);
  const { success, error } = useToast();

  useEffect(() => {
    const prevTitle = document.title;
    if (atom?.title) {
      document.title = `${atom.title} - AtomicOS`;
    }
    return () => {
      document.title = prevTitle;
    };
  }, [atom?.title]);

  useEffect(() => {
    const root = document.documentElement;
    const prevTheme = root.getAttribute("data-theme");
    const hadLandingPage = root.hasAttribute("data-page");

    root.setAttribute("data-page", "landing");
    root.setAttribute("data-theme", "night");

    return () => {
      if (!hadLandingPage) {
        root.removeAttribute("data-page");
      }
      if (prevTheme) {
        root.setAttribute("data-theme", prevTheme);
      } else {
        root.removeAttribute("data-theme");
      }
    };
  }, []);

  const summaryText = (atom?.summary_blocks ?? [])
    .map((block) => block.text ?? "")
    .filter((line) => line.trim().length > 0)
    .join("\n\n");

  const handleCopyNotes = async () => {
    if (!atom) return;
    const parts = [`# ${atom.title}`];
    if (summaryText) parts.push("", summaryText);
    if (atom.reminders.length > 0) {
      parts.push("", `## ${t(AppLocales.SharedAtom.ActionItemsTitle)}`);
      atom.reminders.forEach((item) => {
        parts.push(`- [${item.completed ? "x" : " "}] ${item.title}`);
      });
    }
    const text = parts.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      success(t(AppLocales.SharedAtom.NotesCopied));
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(area);
        if (copied) {
          success(t(AppLocales.SharedAtom.NotesCopied));
        } else {
          error(t(AppLocales.Common.Error));
        }
      } catch {
        error(t(AppLocales.Common.Error));
      }
    }
  };

  const durationMins =
    atom?.duration_secs && atom.duration_secs > 0
      ? Math.max(1, Math.round(atom.duration_secs / 60))
      : null;

  return (
    <div className="al-root min-h-screen text-base-content">
      <div className="al-bg" aria-hidden="true" />

      <div className="al-content">
        <header className="sticky top-0 z-20 border-b border-white/6 bg-base-100/80 backdrop-blur-md">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <TextLink
              to={AppRoutes.client.public.ROOT}
              className="inline-flex items-center gap-2.5 text-base-content font-semibold no-underline!"
            >
              <Asset
                asset={brand.atomAvatar}
                showLoadingPlaceholder={false}
                width={28}
                height={28}
                className="w-7 h-7 rounded-full object-contain bg-primary/15 p-0.5 shrink-0 ring-1 ring-primary/40"
              />
              <span className="font-display tracking-tight">AtomicOS</span>
              <Badge variant={BadgeVariants.PRIMARY} size={ComponentSizes.XS}>
                {t(AppLocales.SharedAtom.Badge)}
              </Badge>
            </TextLink>

            <TextLink
              to={AppRoutes.client.public.ROOT}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 text-primary px-3.5 py-1.5 text-caption font-semibold hover:bg-primary/25 transition-colors no-underline!"
            >
              <span>{t(AppLocales.SharedAtom.TryCta)}</span>
              <iconsLib.arrowRight className="w-3.5 h-3.5 shrink-0" />
            </TextLink>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
          {isLoading ? (
            <div className="al-surface rounded-2xl p-8 text-center text-base-content/70">
              {t(AppLocales.SharedAtom.Loading)}
            </div>
          ) : !atom ? (
            <div className="al-surface rounded-2xl p-8 text-center space-y-4">
              <Asset
                asset={brand.atomAvatar}
                showLoadingPlaceholder={false}
                width={56}
                height={56}
                className="w-14 h-14 mx-auto rounded-full object-contain bg-primary/10 p-1"
              />
              <h1 className="text-xl font-bold text-base-content">
                {t(AppLocales.SharedAtom.NotFoundTitle)}
              </h1>
              <p className="text-body-s text-base-content/70 max-w-md mx-auto">
                {t(AppLocales.SharedAtom.NotFoundDesc)}
              </p>
              <div className="pt-2">
                <TextLink
                  to={AppRoutes.client.public.ROOT}
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-content px-5 py-2.5 text-body-s font-semibold no-underline!"
                >
                  {t(AppLocales.SharedAtom.BackHome)}
                </TextLink>
              </div>
            </div>
          ) : (
            <>
              <article className="al-bento-a rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-base-content flex-1 min-w-50">
                      {atom.title}
                    </h1>
                    <Button
                      type={ButtonTypes.BUTTON}
                      variant={ButtonVariants.SECONDARY}
                      size={ComponentSizes.SM}
                      onClick={handleCopyNotes}
                      className="rounded-full! shrink-0!"
                    >
                      <iconsLib.document className="w-3.5 h-3.5 mr-1.5" />
                      {t(AppLocales.SharedAtom.CopyNotes)}
                    </Button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-caption text-base-content/60">
                    <span>
                      <DateTime
                        value={atom.meeting_started_at || atom.created_at}
                      />
                    </span>
                    {durationMins !== null && (
                      <Badge
                        variant={BadgeVariants.SECONDARY}
                        size={ComponentSizes.XS}
                      >
                        {t(AppLocales.SharedAtom.DurationMinutes, {
                          count: durationMins,
                        })}
                      </Badge>
                    )}
                  </div>
                  {atom.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {atom.keywords.map((keyword) => (
                        <Badge
                          key={keyword}
                          variant={BadgeVariants.PRIMARY}
                          size={ComponentSizes.XS}
                        >
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-white/8 pt-5 space-y-3">
                  <h2 className="text-body-s font-semibold uppercase tracking-wider text-primary">
                    {t(AppLocales.SharedAtom.SummaryTitle)}
                  </h2>
                  {summaryText ? (
                    <SharedMarkdown content={summaryText} />
                  ) : (
                    <p className="text-body-s text-base-content/60">
                      {t(AppLocales.SharedAtom.NoSummary)}
                    </p>
                  )}
                </div>

                {atom.reminders.length > 0 && (
                  <div className="border-t border-white/8 pt-5 space-y-3">
                    <h2 className="text-body-s font-semibold uppercase tracking-wider text-primary">
                      {t(AppLocales.SharedAtom.ActionItemsTitle)}
                    </h2>
                    <ul className="space-y-2.5">
                      {atom.reminders.map((item, idx) => (
                        <li
                          key={item.id ?? `${item.title}-${idx}`}
                          className="al-neu-inset flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-body-s"
                        >
                          <span
                            className={`mt-1 w-4 h-4 rounded-md border shrink-0 flex items-center justify-center ${
                              item.completed
                                ? "bg-primary border-primary text-primary-content"
                                : "border-base-content/30"
                            }`}
                          >
                            {item.completed && (
                              <iconsLib.check className="w-3 h-3" />
                            )}
                          </span>
                          <span
                            className={
                              item.completed
                                ? "line-through text-base-content/50"
                                : "text-base-content/90"
                            }
                          >
                            {item.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>

              <div className="al-surface rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Asset
                    asset={brand.atomAvatar}
                    showLoadingPlaceholder={false}
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 rounded-full object-contain bg-primary/15 p-0.5 shrink-0 ring-1 ring-primary/30"
                  />
                  <div>
                    <p className="text-body-s font-semibold text-base-content">
                      {t(AppLocales.SharedAtom.FooterTitle)}
                    </p>
                    <p className="text-caption text-base-content/65">
                      {t(AppLocales.SharedAtom.FooterSubtitle)}
                    </p>
                  </div>
                </div>

                <TextLink
                  to={AppRoutes.client.public.ROOT}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-content px-4 py-2 text-caption font-semibold hover:opacity-90 transition-opacity shrink-0 no-underline!"
                >
                  <span>{t(AppLocales.SharedAtom.TryCta)}</span>
                  <iconsLib.arrowRight className="w-3.5 h-3.5 shrink-0" />
                </TextLink>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
