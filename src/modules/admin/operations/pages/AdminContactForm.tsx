// src/modules/admin/operations/pages/AdminContactForm.tsx
import React, { useState } from "react";
import { AppLocales, t } from "../../../../locales";
import { FormActionRow, FormContainer, TextInput } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import type { IAdminContact, IAdminContactPayload } from "../types";

interface IAdminContactFormProps {
  mode: typeof ADMIN_ACTIONS.CREATE | typeof ADMIN_ACTIONS.EDIT;
  contact?: IAdminContact | null;
  onSubmit: (values: IAdminContactPayload) => void;
  onCancel: () => void;
}

export const AdminContactForm: React.FC<IAdminContactFormProps> = ({
  mode,
  contact,
  onSubmit,
  onCancel,
}) => {
  const [email, setEmail] = useState(contact?.email ?? "");
  const [displayName, setDisplayName] = useState(contact?.display_name ?? "");
  const [userId, setUserId] = useState(contact?.user_id ?? "");
  const [linkedUserId, setLinkedUserId] = useState(
    contact?.linked_user_id ?? "",
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() && !displayName.trim()) return;

    onSubmit({
      ...(mode === ADMIN_ACTIONS.CREATE && userId.trim()
        ? { user_id: userId.trim() }
        : {}),
      email: email.trim().toLowerCase() || null,
      display_name: displayName.trim() || undefined,
      linked_user_id: linkedUserId.trim() || null,
    });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <TextInput
          label={t(AppLocales.Admin.Common.Detail.Email)}
          type="email"
          value={email}
          placeholder={t(AppLocales.Admin.Operations.Contacts.EmailPlaceholder)}
          onChange={(e) => setEmail(e.target.value)}
          required={!displayName.trim()}
        />

        <TextInput
          label={t(AppLocales.Admin.Common.Detail.Name)}
          value={displayName}
          placeholder={t(
            AppLocales.Admin.Operations.Contacts.DisplayNamePlaceholder,
          )}
          onChange={(e) => setDisplayName(e.target.value)}
          required={!email.trim()}
        />

        {mode === ADMIN_ACTIONS.CREATE && (
          <TextInput
            label={t(AppLocales.Admin.Operations.Contacts.UserIdLabel)}
            value={userId}
            placeholder={t(
              AppLocales.Admin.Operations.Contacts.UserIdPlaceholder,
            )}
            onChange={(e) => setUserId(e.target.value)}
          />
        )}

        <TextInput
          label={t(AppLocales.Admin.Operations.Contacts.LinkedUserIdLabel)}
          value={linkedUserId}
          placeholder={t(
            AppLocales.Admin.Operations.Contacts.LinkedUserIdPlaceholder,
          )}
          onChange={(e) => setLinkedUserId(e.target.value)}
        />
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
