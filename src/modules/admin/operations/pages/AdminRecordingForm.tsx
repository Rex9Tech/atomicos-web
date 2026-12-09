// src/modules/admin/operations/pages/AdminRecordingForm.tsx
import React, { useMemo, useState } from "react";
import { Dropdown } from "../../../../design";
import { AppLocales, t } from "../../../../locales";
import { FormActionRow, FormContainer, TextInput } from "../../components";
import { RECORDING_STATUSES } from "../constants";
import type { IAdminRecordingDetail, IAdminRecordingPayload } from "../types";

interface IAdminRecordingFormProps {
  recording: IAdminRecordingDetail;
  onSubmit: (values: IAdminRecordingPayload) => void;
  onCancel: () => void;
}

export const AdminRecordingForm: React.FC<IAdminRecordingFormProps> = ({
  recording,
  onSubmit,
  onCancel,
}) => {
  const [title, setTitle] = useState(
    recording.title || recording.atom_title || "",
  );
  const [status, setStatus] = useState(recording.status);

  const statusOptions = useMemo(
    () => [
      {
        value: RECORDING_STATUSES.RECORDING,
        label: t(AppLocales.Admin.Operations.Status.Recording),
      },
      {
        value: RECORDING_STATUSES.PAUSED,
        label: t(AppLocales.Admin.Operations.Status.Paused),
      },
      {
        value: RECORDING_STATUSES.PROCESSING,
        label: t(AppLocales.Admin.Operations.Status.Processing),
      },
      {
        value: RECORDING_STATUSES.COMPLETED,
        label: t(AppLocales.Admin.Operations.Status.Completed),
      },
      {
        value: RECORDING_STATUSES.FAILED,
        label: t(AppLocales.Admin.Operations.Status.Failed),
      },
    ],
    [],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      status,
    });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <TextInput
          label={t(AppLocales.Admin.Operations.Recordings.Table.Title)}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Dropdown
          label={t(AppLocales.Admin.Operations.Atoms.Table.Status)}
          options={statusOptions}
          value={status}
          onValueChange={setStatus}
        />
      </div>

      <FormActionRow
        cancelLabel={t(AppLocales.Admin.Common.Actions.Cancel)}
        submitLabel={t(AppLocales.Admin.Common.Actions.Save)}
        onCancel={onCancel}
      />
    </FormContainer>
  );
};
