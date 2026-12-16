// src/modules/admin/operations/pages/AdminAtomContactDetailPage.tsx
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
import { AdminState, VoiceSampleCard } from "../../components";
import { ADMIN_ACTIONS, ADMIN_RESOURCES } from "../../constants";
import { useAdminDetail } from "../../hooks/useAdminDetail";
import OperationsController from "../operations.controller";
import type { IAdminAtomContact } from "../types";

const loadAtomContact = async (id: string) => {
  const result = await OperationsController.getAtomContact(id);
  return { ...result, record: result.atomContact };
};

export const AdminAtomContactDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { can } = usePermissions();
  const { record: item, error } = useAdminDetail<IAdminAtomContact>(
    id,
    loadAtomContact,
  );

  const listPath = AppRoutes.client.protected.admin.ATOM_CONTACTS;

  return (
    <div className="space-y-6">
      <DetailHeader
        breadcrumbs={[
          {
            label: t(AppLocales.Admin.Common.Detail.Admin),
            to: AppRoutes.client.protected.admin.HOME,
          },
          {
            label: t(AppLocales.Admin.Operations.AtomContacts.Title),
            to: listPath,
          },
          {
            label:
              item?.contact_display_name ||
              item?.speaker_label ||
              t(AppLocales.Admin.Common.Detail.Details),
          },
        ]}
        title={
          item?.contact_display_name ||
          item?.speaker_label ||
          t(AppLocales.Admin.Operations.AtomContacts.DetailTitle)
        }
        description={
          item?.atom_title ||
          t(AppLocales.Admin.Operations.AtomContacts.Description)
        }
        backTo={listPath}
        icon={iconsLib.userGroup}
        action={
          item &&
          can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.ATOM_CONTACTS) ? (
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.SECONDARY}
              size={ButtonSizes.SM}
              onClick={() =>
                navigate(
                  AppRoutes.withId(
                    AppRoutes.client.protected.admin.ATOM_CONTACT_EDIT,
                    item.id,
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
          item ? (
            <Badge variant={BadgeVariants.PRIMARY} size={ComponentSizes.SM}>
              {item.source}
            </Badge>
          ) : undefined
        }
        entityId={item?.id}
        timestamps={
          item
            ? {
                createdAt: item.created_at,
                updatedAt: item.updated_at,
              }
            : undefined
        }
      />

      {error ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : item ? (
        <div className="space-y-6">
          <DetailSection
            title={t(AppLocales.Admin.Operations.AtomContacts.Overview)}
            icon={iconsLib.userGroup}
          >
            <DetailGrid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              <DetailField
                label={t(
                  AppLocales.Admin.Operations.AtomContacts.LinkedMeeting,
                )}
                value={
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        AppRoutes.withId(
                          AppRoutes.client.protected.admin.ATOM_DETAIL,
                          item.atom_id,
                        ),
                      )
                    }
                    className="cursor-pointer font-semibold text-primary hover:underline text-left"
                  >
                    {item.atom_title || item.atom_id}
                  </button>
                }
              />
              <DetailField
                label={t(
                  AppLocales.Admin.Operations.AtomContacts.LinkedContact,
                )}
                value={
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        AppRoutes.withId(
                          AppRoutes.client.protected.admin.CONTACT_DETAIL,
                          item.contact_id,
                        ),
                      )
                    }
                    className="cursor-pointer font-semibold text-primary hover:underline text-left"
                  >
                    {item.contact_display_name ||
                      item.contact_email ||
                      item.contact_id}
                  </button>
                }
              />
              <DetailField
                label={t(
                  AppLocales.Admin.Operations.AtomContacts.Table.SpeakerLabel,
                )}
                value={item.speaker_label || "-"}
                mono={Boolean(item.speaker_label)}
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.AtomContacts.Table.Source)}
                value={
                  <Badge variant={BadgeVariants.DEFAULT} size={ComponentSizes.SM}>
                    {item.source}
                  </Badge>
                }
              />
              <DetailField
                label={t(
                  AppLocales.Admin.Operations.AtomContacts.Table.RsvpStatus,
                )}
                value={
                  item.rsvp_status ? (
                    <Badge variant={BadgeVariants.INFO} size={ComponentSizes.SM}>
                      {item.rsvp_status}
                    </Badge>
                  ) : (
                    t(AppLocales.Admin.Operations.AtomContacts.RsvpNone)
                  )
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Owner)}
                value={item.user_email || item.user_id || "-"}
              />
              <DetailField
                label={t(AppLocales.Admin.Common.Detail.Email)}
                value={
                  item.contact_email ||
                  item.contact_linked_user_email ||
                  "-"
                }
                copyable={Boolean(
                  item.contact_email || item.contact_linked_user_email,
                )}
                mono={Boolean(
                  item.contact_email || item.contact_linked_user_email,
                )}
              />
              {item.atom_status && (
                <DetailField
                  label={t(AppLocales.Admin.Common.Detail.Status)}
                  value={
                    <StatusBadge
                      status={item.atom_status}
                      label={item.atom_status.toUpperCase()}
                    />
                  }
                />
              )}
              {item.meeting_started_at && (
                <DetailField
                  label={t(AppLocales.Admin.Operations.Atoms.MeetingStarted)}
                  value={
                    <DateTime
                      value={item.meeting_started_at}
                      format={DateTimeFormats.ADMIN}
                    />
                  }
                />
              )}
            </DetailGrid>
          </DetailSection>

          <VoiceSampleCard
            hasVoiceProfile={Boolean(item.has_voice_profile)}
            voiceSample={item.voice_sample}
            source={item.voice_sample_source}
          />
        </div>
      ) : null}
    </div>
  );
};

export default AdminAtomContactDetailPage;
