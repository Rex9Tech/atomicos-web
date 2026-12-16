// src/modules/admin/components/VoiceSampleCard.tsx
import React from "react";
import { iconsLib } from "../../../assets";
import { Badge, BadgeVariants, ComponentSizes, DetailSection } from "../../../design";
import { AppLocales, t } from "../../../locales";

export interface IVoiceSampleCardProps {
  hasVoiceProfile: boolean;
  voiceSample?: string | null;
  source?: "linked_user" | "contact" | "user" | null;
  className?: string;
}

const resolveSourceLabel = (
  source?: "linked_user" | "contact" | "user" | null,
): string | null => {
  switch (source) {
    case "linked_user":
      return t(AppLocales.Admin.Common.VoiceSample.SourceLinkedUser);
    case "contact":
      return t(AppLocales.Admin.Common.VoiceSample.SourceContact);
    case "user":
      return t(AppLocales.Admin.Common.VoiceSample.SourceUser);
    default:
      return null;
  }
};

export const VoiceSampleCard: React.FC<IVoiceSampleCardProps> = ({
  hasVoiceProfile,
  voiceSample,
  source,
  className,
}) => {
  const cleanSample =
    typeof voiceSample === "string" ? voiceSample.trim() : "";
  const sourceLabel = resolveSourceLabel(source);

  return (
    <DetailSection
      title={t(AppLocales.Admin.Common.VoiceSample.Title)}
      icon={iconsLib.microphone}
      className={className}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant={hasVoiceProfile ? BadgeVariants.SUCCESS : BadgeVariants.DEFAULT}
            size={ComponentSizes.SM}
          >
            {hasVoiceProfile
              ? t(AppLocales.Admin.Common.VoiceSample.Enrolled)
              : t(AppLocales.Admin.Common.VoiceSample.NotEnrolled)}
          </Badge>
          {sourceLabel && (
            <Badge variant={BadgeVariants.INFO} size={ComponentSizes.SM}>
              {sourceLabel}
            </Badge>
          )}
        </div>

        {cleanSample.length > 0 ? (
          <div className="rounded-xl border border-base-300 bg-base-200/70 p-3">
            <audio
              controls
              preload="metadata"
              src={`data:audio/mpeg;base64,${cleanSample}`}
              className="w-full"
            />
          </div>
        ) : (
          <p className="text-body-s text-base-content/60">
            {t(AppLocales.Admin.Common.VoiceSample.EmptyDesc)}
          </p>
        )}
      </div>
    </DetailSection>
  );
};
