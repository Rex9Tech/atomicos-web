// src/modules/admin/operations/pages/AdminRecordingDetailPage.tsx
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { iconsLib } from "../../../../assets";
import { useToast } from "../../../../contexts/ToastContext";
import {
  Button,
  ButtonSizes,
  ButtonTypes,
  ButtonVariants,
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
import type { IAdminRecordingDetail } from "../types";

const loadRecording = async (id: string) => {
  const result = await OperationsController.getRecording(id);
  return { ...result, record: result.recording };
};

export const AdminRecordingDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { can } = usePermissions();
  const [isReprocessing, setIsReprocessing] = useState(false);

  const {
    record: recording,
    error,
    reload,
  } = useAdminDetail<IAdminRecordingDetail>(id, loadRecording);

  const listPath = AppRoutes.client.protected.admin.RECORDINGS;

  const handleReprocess = async () => {
    if (!recording) return;
    setIsReprocessing(true);
    const result = await OperationsController.reprocessRecording(recording.id);
    setIsReprocessing(false);

    if (result.success) {
      toast.success(
        t(AppLocales.Admin.Operations.Recordings.ReprocessStarted),
      );
      await reload();
    } else if (result.error) {
      toast.error(result.error);
    }
  };

  return (
    <div className="space-y-6">
      <DetailHeader
        breadcrumbs={[
          {
            label: t(AppLocales.Admin.Common.Detail.Admin),
            to: AppRoutes.client.protected.admin.HOME,
          },
          {
            label: t(AppLocales.Admin.Operations.Recordings.Title),
            to: listPath,
          },
          {
            label:
              recording?.title ||
              recording?.atom_title ||
              t(AppLocales.Admin.Common.Detail.Details),
          },
        ]}
        title={
          recording?.title ||
          recording?.atom_title ||
          t(AppLocales.Admin.Operations.Recordings.DetailTitle)
        }
        description={
          recording?.user_email ||
          t(AppLocales.Admin.Operations.Recordings.Description)
        }
        backTo={listPath}
        icon={iconsLib.microphone}
        action={
          recording && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.RECORDINGS) ? (
            <div className="flex flex-wrap items-center gap-2">
              {Boolean(recording.atom_id) && (
                <Button
                  type={ButtonTypes.BUTTON}
                  variant={ButtonVariants.SECONDARY}
                  size={ButtonSizes.SM}
                  isLoading={isReprocessing}
                  onClick={handleReprocess}
                >
                  <iconsLib.arrowPath className="mr-1.5 h-4 w-4" />
                  {t(AppLocales.Admin.Operations.Recordings.ReprocessButton)}
                </Button>
              )}
              <Button
                type={ButtonTypes.BUTTON}
                variant={ButtonVariants.PRIMARY}
                size={ButtonSizes.SM}
                onClick={() =>
                  navigate(
                    AppRoutes.withId(
                      AppRoutes.client.protected.admin.RECORDING_EDIT,
                      recording.id,
                    ),
                  )
                }
              >
                <iconsLib.pencilSquare className="mr-1.5 h-4 w-4" />
                {t(AppLocales.Admin.Common.Actions.Edit)}
              </Button>
            </div>
          ) : undefined
        }
        statusBadge={
          recording ? (
            <StatusBadge
              status={recording.status}
              label={recording.status.toUpperCase()}
            />
          ) : undefined
        }
        entityId={recording?.id}
        timestamps={
          recording
            ? {
                createdAt: recording.created_at,
                updatedAt: recording.updated_at,
              }
            : undefined
        }
      />

      {error ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : recording ? (
        <div className="space-y-6">
          <DetailSection
            title={t(AppLocales.Admin.Operations.Recordings.Overview)}
            icon={iconsLib.microphone}
          >
            <DetailGrid className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Status)}
                value={
                  <StatusBadge
                    status={recording.status}
                    label={recording.status.toUpperCase()}
                  />
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Duration)}
                value={
                  <span className="font-mono text-body-s font-semibold">
                    {formatDurationSeconds(recording.duration_secs)}
                  </span>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Owner)}
                value={recording.user_email || recording.user_name || "-"}
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Recordings.LinkedAtom)}
                value={
                  recording.atom_id ? (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          AppRoutes.withId(
                            AppRoutes.client.protected.admin.ATOM_DETAIL,
                            recording.atom_id!,
                          ),
                        )
                      }
                      className="cursor-pointer text-left text-body-s font-semibold text-primary hover:underline"
                    >
                      {recording.atom_title || recording.atom_id}
                    </button>
                  ) : (
                    "-"
                  )
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Recordings.ChunksCount)}
                value={recording.transcript_chunks_count}
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Recordings.CharsCount)}
                value={recording.transcript_chars_count.toLocaleString()}
              />
              {recording.started_at && (
                <DetailField
                  label={t(AppLocales.Admin.Operations.Recordings.StartedAt)}
                  value={
                    <DateTime
                      value={recording.started_at}
                      format={DateTimeFormats.ADMIN}
                    />
                  }
                />
              )}
              {recording.ended_at && (
                <DetailField
                  label={t(AppLocales.Admin.Operations.Recordings.EndedAt)}
                  value={
                    <DateTime
                      value={recording.ended_at}
                      format={DateTimeFormats.ADMIN}
                    />
                  }
                />
              )}
            </DetailGrid>
          </DetailSection>

          <DetailSection
            title={t(AppLocales.Admin.Operations.Recordings.TranscriptChunks)}
            icon={iconsLib.document}
          >
            {recording.transcripts?.length ? (
              <div className="space-y-3">
                {recording.transcripts.map((chunk) => (
                  <div
                    key={chunk.id}
                    className="rounded-md border border-base-300 bg-base-200/40 p-3.5"
                  >
                    <div className="mb-1.5 flex items-center justify-between text-caption text-base-content opacity-60">
                      <span className="font-mono font-semibold">
                        #{chunk.sequence_index}
                      </span>
                      <span className="font-mono">
                        {formatDurationSeconds(chunk.started_at_secs)} -{" "}
                        {formatDurationSeconds(chunk.ended_at_secs)}
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap text-body-s text-base-content">
                      {chunk.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-body-s text-base-content opacity-60">
                {t(AppLocales.Admin.Operations.Recordings.NoTranscripts)}
              </p>
            )}
          </DetailSection>
        </div>
      ) : null}
    </div>
  );
};

export default AdminRecordingDetailPage;
