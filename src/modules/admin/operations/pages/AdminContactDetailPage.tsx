// src/modules/admin/operations/pages/AdminContactDetailPage.tsx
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
} from "../../../../design";
import { usePermissions } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AdminState, VoiceSampleCard } from "../../components";
import { ADMIN_ACTIONS, ADMIN_RESOURCES } from "../../constants";
import { useAdminDetail } from "../../hooks/useAdminDetail";
import OperationsController from "../operations.controller";
import type { IAdminContact } from "../types";

const loadContact = async (id: string) => {
  const result = await OperationsController.getContact(id);
  return { ...result, record: result.contact };
};

export const AdminContactDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { can } = usePermissions();
  const { record: contact, error } = useAdminDetail<IAdminContact>(
    id,
    loadContact,
  );

  const listPath = AppRoutes.client.protected.admin.CONTACTS;

  return (
    <div className="space-y-6">
      <DetailHeader
        breadcrumbs={[
          {
            label: t(AppLocales.Admin.Common.Detail.Admin),
            to: AppRoutes.client.protected.admin.HOME,
          },
          { label: t(AppLocales.Admin.Operations.Contacts.Title), to: listPath },
          {
            label:
              contact?.resolved_display_name ||
              t(AppLocales.Admin.Common.Detail.Details),
          },
        ]}
        title={
          contact?.resolved_display_name ||
          t(AppLocales.Admin.Operations.Contacts.DetailTitle)
        }
        description={
          contact?.email ||
          t(AppLocales.Admin.Operations.Contacts.Description)
        }
        backTo={listPath}
        icon={iconsLib.user}
        action={
          contact && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.CONTACTS) ? (
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.SECONDARY}
              size={ButtonSizes.SM}
              onClick={() =>
                navigate(
                  AppRoutes.withId(
                    AppRoutes.client.protected.admin.CONTACT_EDIT,
                    contact.id,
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
          contact ? (
            <Badge
              variant={contact.linked ? BadgeVariants.SUCCESS : BadgeVariants.DEFAULT}
              size={ComponentSizes.SM}
            >
              {contact.linked
                ? t(AppLocales.Admin.Operations.Contacts.LinkedBadge)
                : t(AppLocales.Admin.Operations.Contacts.ExternalBadge)}
            </Badge>
          ) : undefined
        }
        entityId={contact?.id}
        timestamps={
          contact
            ? {
                createdAt: contact.created_at,
                updatedAt: contact.updated_at,
              }
            : undefined
        }
      />

      {error ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : contact ? (
        <div className="space-y-6">
          <DetailSection
            title={t(AppLocales.Admin.Operations.Contacts.Overview)}
            icon={iconsLib.user}
          >
            <DetailGrid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              <DetailField
                label={t(AppLocales.Admin.Common.Detail.Name)}
                value={contact.resolved_display_name}
              />
              <DetailField
                label={t(AppLocales.Admin.Common.Detail.Email)}
                value={contact.email || "-"}
                copyable={Boolean(contact.email)}
                mono={Boolean(contact.email)}
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Atoms.Table.Owner)}
                value={
                  contact.user_email || contact.user_name || contact.user_id
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Contacts.Table.LinkedAccount)}
                value={
                  contact.linked_user_id ? (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          AppRoutes.withId(
                            AppRoutes.client.protected.admin.USER_DETAIL,
                            contact.linked_user_id!,
                          ),
                        )
                      }
                      className="cursor-pointer font-mono text-caption font-semibold text-primary hover:underline"
                    >
                      {contact.linked_user_email ||
                        contact.linked_user_name ||
                        contact.linked_user_id}
                    </button>
                  ) : (
                    t(AppLocales.Admin.Operations.Contacts.ExternalBadge)
                  )
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Contacts.Table.AtomsCount)}
                value={
                  <span className="font-mono text-body-s font-semibold tabular-nums text-primary">
                    {contact.atoms_count}
                  </span>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Operations.Contacts.Table.LastMetAt)}
                value={
                  contact.last_met_at ? (
                    <DateTime
                      value={contact.last_met_at}
                      format={DateTimeFormats.ADMIN}
                    />
                  ) : (
                    "-"
                  )
                }
              />
            </DetailGrid>
          </DetailSection>

          <VoiceSampleCard
            hasVoiceProfile={Boolean(contact.has_voice_profile)}
            voiceSample={contact.voice_sample}
            source={contact.voice_sample_source}
          />

          <DetailSection
            title={t(AppLocales.Admin.Operations.Contacts.Meetings)}
            icon={iconsLib.sparkles}
          >
            {contact.atom_contacts && contact.atom_contacts.length > 0 ? (
              <div className="space-y-2.5">
                {contact.atom_contacts.map((entry) => (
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
                              AppRoutes.client.protected.admin.ATOM_DETAIL,
                              entry.atom_id,
                            ),
                          );
                        }}
                        className="block truncate text-left font-semibold text-base-content hover:text-primary hover:underline"
                      >
                        {entry.atom_title ||
                          t(AppLocales.Admin.Operations.Atoms.Untitled)}
                      </button>
                      <div className="flex flex-wrap items-center gap-2 text-caption text-base-content/65">
                        {entry.speaker_label && (
                          <span className="font-mono text-primary">
                            {entry.speaker_label}
                          </span>
                        )}
                        <DateTime
                          value={entry.meeting_started_at || entry.created_at}
                          format={DateTimeFormats.ADMIN}
                        />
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
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-body-s text-base-content/60">
                {t(AppLocales.Admin.Operations.Contacts.NoMeetings)}
              </p>
            )}
          </DetailSection>
        </div>
      ) : null}
    </div>
  );
};

export default AdminContactDetailPage;
