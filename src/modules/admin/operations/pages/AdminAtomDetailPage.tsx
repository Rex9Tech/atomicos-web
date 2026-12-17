// src/modules/admin/operations/pages/AdminAtomDetailPage.tsx
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { iconsLib } from "../../../../assets";
import {
  Badge,
  BadgeVariants,
  Button,
  ButtonSizes,
  ButtonTypes,
  ButtonVariants,
  ComponentSizes,
  DateTime,
  DateTimeFormats,
  DetailField,
  DetailGrid,
  DetailHeader,
  DetailSection,
  StatusBadge,
} from "../../../../design";
import { usePermissions } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AdminState } from "../../components";
import { ADMIN_ACTIONS, ADMIN_RESOURCES } from "../../constants";
import { useAdminDetail } from "../../hooks/useAdminDetail";
import { formatDurationSeconds } from "../helpers/durationFormat.helper";
import OperationsController from "../operations.controller";
import type { IAdminAtomDetail } from "../types";

const loadAtom = async (id: string) => {
  const result = await OperationsController.getAtom(id);
  return { ...result, record: result.atom };
};

export const AdminAtomDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { can } = usePermissions();
  const { record: atom, error } = useAdminDetail<IAdminAtomDetail>(
    id,
    loadAtom,
  );

  const listPath = AppRoutes.client.protected.admin.ATOMS;

  const formatBlockContent = (item: Record<string, unknown>): string => {
    const text =
      item.content ||
      item.text ||
      item.summary ||
      item.title ||
      JSON.stringify(item);
    return typeof text === "string" ? text : JSON.stringify(text);
  };

  return (
    <div className="space-y-6">
      <DetailHeader
        breadcrumbs={[
          {
            label: t(AppLocales.Admin.Common.Detail.Admin),
            to: AppRoutes.client.protected.admin.HOME,
          },
          { label: t(AppLocales.Admin.Operations.Atoms.Title), to: listPath },
          {
            label: atom?.title
              ? atom.title
              : t(AppLocales.Admin.Common.Detail.Details),
          },
        ]}
        title={atom?.title || t(AppLocales.Admin.Operations.Atoms.DetailTitle)}
        description={
          atom?.user_email || t(AppLocales.Admin.Operations.Atoms.Description)
        }
        backTo={listPath}
        icon={iconsLib.sparkles}
        action={
          atom && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.ATOMS) ? (
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.SECONDARY}
              size={ButtonSizes.SM}
              onClick={() =>
                navigate(
                  AppRoutes.withId(
                    AppRoutes.client.protected.admin.ATOM_EDIT,
                    atom.id,
                  ),
                )
              }
            >
              <iconsLib.pencilSquare className="mr-1.5 h-4 w-4" />
              {t(AppLocales.Admin.Common.Actions.Edit)}
            </Button>
          ) : undefined
        }
        statusBadge={
          atom ? (
            <StatusBadge
              status={atom.status}
              label={(atom.status || "").toUpperCase()}
            />
          ) : undefined
        }
        entityId={atom?.id}
        timestamps={
          atom
            ? {
                createdAt: atom.created_at,
                updatedAt: atom.updated_at,
              }
            : undefined
        }
      />

      {error ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : atom ? (
        <div className="space-y-6">
          <DetailSection
            title={t(AppLocales.Admin.Operations.Atoms.Overview)}
            icon={iconsLib.sparkles}
          >
            <DetailGrid className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Source)}
                value={
                  <Badge
                    variant={BadgeVariants.DEFAULT}
                    size={ComponentSizes.SM}
                  >
                    {atom.source}
                  </Badge>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.RecordingStatus)}
                value={
                  atom.recording_status ? (
                    <StatusBadge
                      status={atom.recording_status}
                      label={atom.recording_status.toUpperCase()}
                    />
                  ) : (
                    "-"
                  )
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Duration)}
                value={
                  <span className="font-mono text-body-s font-semibold">
                    {formatDurationSeconds(atom.duration_secs)}
                  </span>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Participants)}
                value={atom.participants_count ?? 0}
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Owner)}
                value={atom.user_email || atom.user_name || "-"}
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Neuron)}
                value={atom.category_name || "-"}
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.ShareToken)}
                value={
                  atom.shared && atom.share_token ? (
                    <Badge
                      variant={BadgeVariants.INFO}
                      size={ComponentSizes.XS}
                    >
                      {atom.share_token}
                    </Badge>
                  ) : (
                    "-"
                  )
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Recordings.LinkedRecording)}
                value={
                  atom.recording_id ? (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          AppRoutes.withId(
                            AppRoutes.client.protected.admin.RECORDING_DETAIL,
                            atom.recording_id!,
                          ),
                        )
                      }
                      className="cursor-pointer font-mono text-caption font-semibold text-primary hover:underline"
                    >
                      {atom.recording_id.slice(0, 8)}...
                    </button>
                  ) : (
                    "-"
                  )
                }
              />
              {atom.meeting_started_at && (
                <DetailField
                  label={t(AppLocales.Admin.Operations.Atoms.MeetingStarted)}
                  value={
                    <DateTime
                      value={atom.meeting_started_at}
                      format={DateTimeFormats.ADMIN}
                    />
                  }
                />
              )}
              {atom.meeting_ended_at && (
                <DetailField
                  label={t(AppLocales.Admin.Operations.Atoms.MeetingEnded)}
                  value={
                    <DateTime
                      value={atom.meeting_ended_at}
                      format={DateTimeFormats.ADMIN}
                    />
                  }
                />
              )}
            </DetailGrid>
          </DetailSection>

          <DetailSection
            title={t(AppLocales.Admin.Operations.Atoms.MeetingContacts)}
            icon={iconsLib.userGroup}
          >
            {atom.atom_contacts && atom.atom_contacts.length > 0 ? (
              <div className="space-y-2.5">
                {atom.atom_contacts.map((entry) => (
                  <div
                    key={entry.id}
                    onClick={() =>
                      navigate(
                        AppRoutes.withId(
                          AppRoutes.client.protected.admin.ATOM_CONTACT_DETAIL,
                          entry.id,
                        ),
                      )
                    }
                    className="flex cursor-pointer flex-col gap-2 rounded-xl border border-base-300 bg-base-200/50 p-3.5 transition-colors hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(
                            AppRoutes.withId(
                              AppRoutes.client.protected.admin.CONTACT_DETAIL,
                              entry.contact_id,
                            ),
                          );
                        }}
                        className="block truncate text-left font-semibold text-base-content hover:text-primary hover:underline"
                      >
                        {entry.display_name || entry.email || entry.contact_id}
                      </button>
                      <div className="flex flex-wrap items-center gap-2 text-caption text-base-content/65">
                        {entry.speaker_label && (
                          <span className="font-mono text-primary">
                            {entry.speaker_label}
                          </span>
                        )}
                        {entry.email && <span>{entry.email}</span>}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <Badge variant={BadgeVariants.DEFAULT} size={ComponentSizes.XS}>
                        {entry.source}
                      </Badge>
                      {entry.rsvp_status && (
                        <Badge variant={BadgeVariants.INFO} size={ComponentSizes.XS}>
                          {entry.rsvp_status}
                        </Badge>
                      )}
                      {entry.linked && (
                        <Badge variant={BadgeVariants.SUCCESS} size={ComponentSizes.XS}>
                          {t(AppLocales.Admin.Operations.Contacts.LinkedBadge)}
                        </Badge>
                      )}
                      {entry.has_voice_profile && (
                        <Badge variant={BadgeVariants.PRIMARY} size={ComponentSizes.XS}>
                          {t(AppLocales.Admin.Common.VoiceSample.Enrolled)}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-body-s text-base-content/60">
                {t(AppLocales.Admin.Operations.Atoms.NoMeetingContacts)}
              </p>
            )}
          </DetailSection>

          {(atom.keywords?.length > 0 || atom.entities?.length > 0) && (
            <DetailSection
              title={t(AppLocales.Admin.Operations.Atoms.KeywordsAndEntities)}
              icon={iconsLib.tag}
            >
              <div className="space-y-4">
                {atom.keywords?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {atom.keywords.map((kw, idx) => (
                      <Badge
                        key={`${kw}-${idx}`}
                        variant={BadgeVariants.PRIMARY}
                        size={ComponentSizes.SM}
                      >
                        {kw}
                      </Badge>
                    ))}
                  </div>
                )}
                {atom.entities?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {atom.entities.map((entity, idx) => (
                      <Badge
                        key={`entity-${idx}`}
                        variant={BadgeVariants.DEFAULT}
                        size={ComponentSizes.SM}
                      >
                        {String(entity.name || entity.label || JSON.stringify(entity))}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </DetailSection>
          )}

          {(() => {
            const smartNotes = Array.isArray(atom.metadata?.smart_notes)
              ? atom.metadata.smart_notes.filter(
                  (entry): entry is string =>
                    typeof entry === "string" && entry.trim().length > 0,
                )
              : [];
            if (smartNotes.length === 0) return null;

            return (
              <DetailSection
                title={t(AppLocales.Admin.Operations.Atoms.SmartNotes)}
                icon={iconsLib.sparkles}
              >
                <ul className="space-y-1.5 rounded-md bg-base-200 p-4 text-body-s text-base-content">
                  {smartNotes.map((entry, idx) => (
                    <li key={`smart-note-${idx}`} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            );
          })()}

          {atom.note && (
            <DetailSection
              title={t(AppLocales.Admin.Operations.Atoms.Note)}
              icon={iconsLib.document}
            >
              <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-md bg-base-200 p-4 text-body-s text-base-content">
                {atom.note}
              </pre>
            </DetailSection>
          )}

          {atom.summary_blocks?.length > 0 && (
            <DetailSection
              title={t(AppLocales.Admin.Operations.Atoms.SummaryBlocks)}
              icon={iconsLib.sparkles}
            >
              <div className="space-y-3">
                {atom.summary_blocks.map((block, idx) => (
                  <div
                    key={`summary-${idx}`}
                    className="rounded-md border border-base-300 bg-base-200/50 p-3 text-body-s text-base-content"
                  >
                    {formatBlockContent(block)}
                  </div>
                ))}
              </div>
            </DetailSection>
          )}

          {atom.transcript_segments?.length > 0 && (
            <DetailSection
              title={t(AppLocales.Admin.Operations.Atoms.TranscriptSegments)}
              icon={iconsLib.microphone}
            >
              <div className="max-h-96 space-y-2 overflow-y-auto">
                {atom.transcript_segments.map((seg, idx) => (
                  <div
                    key={`segment-${idx}`}
                    className="rounded-md border border-base-300 bg-base-200/40 p-3 text-body-s"
                  >
                    {Boolean(seg.speaker) && (
                      <span className="mr-2 font-semibold text-primary">
                        {String(seg.speaker)}:
                      </span>
                    )}
                    <span className="text-base-content">
                      {formatBlockContent(seg)}
                    </span>
                  </div>
                ))}
              </div>
            </DetailSection>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default AdminAtomDetailPage;
