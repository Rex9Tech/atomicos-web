// src/modules/landing/components/StoreBadges.tsx

import React from "react";
import { useToast } from "../../../contexts";
import { useOpenApp, usePublicSettings } from "../helpers";

export type StorePlatform = "ios" | "android";

export interface IStoreBadgeButtonProps {
  platform: StorePlatform;
  size?: "md" | "sm";
  className?: string;
}

const AppleGlyph: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3" />
  </svg>
);

const GooglePlayGlyph: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M3.609 1.814L13.792 12 3.61 22.186a1.97 1.97 0 0 1-.61-1.43V3.244c0-.56.23-1.066.609-1.43zm11.24 11.24l2.707 2.707-11.27 6.45 8.563-9.157zm3.65-3.65l2.742 1.569c.77.441.77 1.613 0 2.054l-2.742 1.569-2.963-2.596 2.963-2.596zM6.286 1.789l11.27 6.45-2.707 2.707-8.563-9.157z" />
  </svg>
);

export const StoreBadgeButton: React.FC<IStoreBadgeButtonProps> = ({
  platform,
  size = "md",
  className = "",
}) => {
  const { iosStoreUrl, androidStoreUrl } = usePublicSettings();
  const openApp = useOpenApp();
  const toast = useToast();

  const isIos = platform === "ios";
  const url = isIos ? iosStoreUrl : androidStoreUrl;
  const subLabel = isIos ? "Download on the" : "Get it on";
  const storeName = isIos ? "App Store" : "Google Play";
  const isSmall = size === "sm";

  const baseClass = `group inline-flex items-center gap-2.5 rounded-full bg-glass-card border border-glass-border backdrop-blur-md text-left text-base-content transition-all duration-200 hover:-translate-y-0.5 hover:bg-glass-card-hover hover:border-glass-border-hover hover:shadow-[0_6px_22px_rgba(var(--color-primary-rgb),0.18)] ${
    isSmall ? "px-3.5 py-2" : "px-4.5 py-2.5"
  } ${className}`;

  const content = (
    <>
      {isIos ? (
        <AppleGlyph
          className={`${
            isSmall ? "w-4.5 h-4.5" : "w-6 h-6"
          } shrink-0 text-base-content transition-colors group-hover:text-primary`}
        />
      ) : (
        <GooglePlayGlyph
          className={`${
            isSmall ? "w-4 h-4" : "w-5.5 h-5.5"
          } shrink-0 text-base-content transition-colors group-hover:text-primary`}
        />
      )}
      <span className="flex flex-col leading-tight">
        <span
          className={`${
            isSmall ? "text-[10px]" : "text-[10.5px]"
          } text-base-content/65 font-medium`}
        >
          {subLabel}
        </span>
        <span
          className={`${
            isSmall ? "text-xs" : "text-sm"
          } font-bold tracking-tight text-base-content`}
        >
          {storeName}
        </span>
      </span>
      {!url && (
        <span className="ml-0.5 rounded-full bg-primary/15 border border-primary/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
          Soon
        </span>
      )}
    </>
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} no-underline hover:no-underline`}
        aria-label={`${subLabel} ${storeName}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        toast.info(
          `${storeName} listing is in final review — start right away on the Web App!`,
        );
        openApp();
      }}
      className={`${baseClass} cursor-pointer`}
      aria-label={`${storeName} coming soon — open AtomicOS web app`}
    >
      {content}
    </button>
  );
};

export interface IStoreBadgesProps {
  size?: "md" | "sm";
  className?: string;
}

export const StoreBadges: React.FC<IStoreBadgesProps> = ({
  size = "md",
  className = "",
}) => (
  <div className={`flex flex-wrap items-center gap-3 ${className}`}>
    <StoreBadgeButton platform="ios" size={size} />
    <StoreBadgeButton platform="android" size={size} />
  </div>
);

export default StoreBadges;
