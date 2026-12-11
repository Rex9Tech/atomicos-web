// src/modules/admin/operations/pages/AdminAtomContactForm.tsx
import React, { useMemo, useState } from "react";
import { Dropdown } from "../../../../design";
import { AppLocales, t } from "../../../../locales";
import { FormActionRow, FormContainer, TextInput } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import { CONTACT_RSVP_STATUSES, CONTACT_SOURCES } from "../constants";
import type {
  IAdminAtom,
  IAdminAtomContact,
  IAdminAtomContactCreatePayload,
  IAdminAtomContactUpdatePayload,
  IAdminContact,
} from "../types";

type TAdminAtomContactFormProps =
  | {
      mode: typeof ADMIN_ACTIONS.CREATE;
      atoms: IAdminAtom[];
      contacts: IAdminContact[];
      atomContact?: never;
      onSubmit: (values: IAdminAtomContactCreatePayload) => void;
      onCancel: () => void;
    }
  | {
      mode: typeof ADMIN_ACTIONS.EDIT;
      atomContact: IAdminAtomContact;
      atoms?: never;
      contacts?: never;
      onSubmit: (values: IAdminAtomContactUpdatePayload) => void;
      onCancel: () => void;
    };

export const AdminAtomContactForm: React.FC<TAdminAtomContactFormProps> = (
  props,
) => {
  const { mode, onCancel } = props;
  const initialRecord =
    mode === ADMIN_ACTIONS.EDIT ? props.atomContact : undefined;

  const [atomId, setAtomId] = useState(initialRecord?.atom_id ?? "");
  const [contactId, setContactId] = useState(initialRecord?.contact_id ?? "");
  const [source, setSource] = useState(
    initialRecord?.source ?? CONTACT_SOURCES.MANUAL,
  );
  const [rsvpStatus, setRsvpStatus] = useState(
    initialRecord?.rsvp_status ?? "",
  );
  const [speakerLabel, setSpeakerLabel] = useState(
    initialRecord?.speaker_label ?? "",
  );

  const atomOptions = useMemo(() => {
    if (mode !== ADMIN_ACTIONS.CREATE) return [];
    return [
      {
        value: "",
        label: t(
          AppLocales.Admin.Operations.AtomContacts.SelectAtomPlaceholder,
        ),
      },
      ...props.atoms.map((atom) => ({
        value: atom.id,
        label: atom.user_email ? `${atom.title} (${atom.user_email})` : atom.title,
      })),
    ];
  }, [mode, props]);

  const contactOptions = useMemo(() => {
    if (mode !== ADMIN_ACTIONS.CREATE) return [];
    return [
      {
        value: "",
        label: t(
          AppLocales.Admin.Operations.AtomContacts.SelectContactPlaceholder,
        ),
      },
      ...props.contacts.map((contact) => ({
        value: contact.id,
        label: `${contact.resolved_display_name} (${contact.email})`,
      })),
    ];
  }, [mode, props]);

  const sourceOptions = useMemo(
    () => [
      {
        value: CONTACT_SOURCES.CALENDAR,
        label: t(AppLocales.Admin.Operations.AtomContacts.Sources.Calendar),
      },
      {
        value: CONTACT_SOURCES.TRANSCRIPT,
        label: t(AppLocales.Admin.Operations.AtomContacts.Sources.Transcript),
      },
      {
        value: CONTACT_SOURCES.MANUAL,
        label: t(AppLocales.Admin.Operations.AtomContacts.Sources.Manual),
      },
    ],
    [],
  );

  const rsvpOptions = useMemo(
    () => [
      {
        value: "",
        label: t(AppLocales.Admin.Operations.AtomContacts.RsvpNone),
      },
      {
        value: CONTACT_RSVP_STATUSES.ACCEPTED,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Accepted,
        ),
      },
      {
        value: CONTACT_RSVP_STATUSES.TENTATIVE,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Tentative,
        ),
      },
      {
        value: CONTACT_RSVP_STATUSES.DECLINED,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Declined,
        ),
      },
      {
        value: CONTACT_RSVP_STATUSES.NEEDS_ACTION,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.NeedsAction,
        ),
      },
    ],
    [],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mode === ADMIN_ACTIONS.CREATE) {
      if (!atomId.trim() || !contactId.trim()) return;
      props.onSubmit({
        atom_id: atomId.trim(),
        contact_id: contactId.trim(),
        source,
        rsvp_status: rsvpStatus || null,
        speaker_label: speakerLabel.trim() || null,
      });
      return;
    }

    props.onSubmit({
      source,
      rsvp_status: rsvpStatus || null,
      speaker_label: speakerLabel.trim() || null,
    });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        {mode === ADMIN_ACTIONS.CREATE ? (
          <>
            <Dropdown
              label={t(AppLocales.Admin.Operations.AtomContacts.AtomIdLabel)}
              options={atomOptions}
              value={atomId}
              onValueChange={setAtomId}
            />
            <Dropdown
              label={t(
                AppLocales.Admin.Operations.AtomContacts.ContactIdLabel,
              )}
              options={contactOptions}
              value={contactId}
              onValueChange={setContactId}
            />
          </>
        ) : (
          <>
            <TextInput
              label={t(AppLocales.Admin.Operations.AtomContacts.AtomIdLabel)}
              value={
                props.atomContact.atom_title || props.atomContact.atom_id
              }
              disabled
            />
            <TextInput
              label={t(
                AppLocales.Admin.Operations.AtomContacts.ContactIdLabel,
              )}
              value={
                props.atomContact.contact_email ||
                props.atomContact.contact_id
              }
              disabled
            />
          </>
        )}

        <Dropdown
          label={t(AppLocales.Admin.Operations.AtomContacts.Table.Source)}
          options={sourceOptions}
          value={source}
          onValueChange={setSource}
        />

        <Dropdown
          label={t(AppLocales.Admin.Operations.AtomContacts.Table.RsvpStatus)}
          options={rsvpOptions}
          value={rsvpStatus}
          onValueChange={setRsvpStatus}
        />

        <div className="md:col-span-2">
          <TextInput
            label={t(
              AppLocales.Admin.Operations.AtomContacts.Table.SpeakerLabel,
            )}
            value={speakerLabel}
            onChange={(e) => setSpeakerLabel(e.target.value)}
          />
        </div>
      </div>

      <FormActionRow
        cancelLabel={t(AppLocales.Admin.Common.Actions.Cancel)}
        submitLabel={t(
          mode === ADMIN_ACTIONS.CREATE
            ? AppLocales.Admin.Common.Actions.Create
            : AppLocales.Admin.Common.Actions.Save,
        )}
        onCancel={onCancel}
      />
    </FormContainer>
  );
};
