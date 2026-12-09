// src/modules/admin/operations/pages/AdminAtomForm.tsx
import React, { useMemo, useState } from "react";
import { Dropdown, Toggle } from "../../../../design";
import { AppLocales, t } from "../../../../locales";
import {
  FormActionRow,
  FormContainer,
  TextArea,
  TextInput,
} from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import {
  ATOM_RECORDING_STATUSES,
  ATOM_SOURCES,
  ATOM_STATUSES,
} from "../constants";
import type {
  IAdminAtomDetail,
  IAdminAtomPayload,
  IAdminCategory,
} from "../types";

interface IAdminAtomFormProps {
  mode: typeof ADMIN_ACTIONS.CREATE | typeof ADMIN_ACTIONS.EDIT;
  atom?: IAdminAtomDetail | null;
  categories: IAdminCategory[];
  onSubmit: (values: IAdminAtomPayload) => void;
  onCancel: () => void;
}

export const AdminAtomForm: React.FC<IAdminAtomFormProps> = ({
  mode,
  atom,
  categories,
  onSubmit,
  onCancel,
}) => {
  const [title, setTitle] = useState(atom?.title ?? "");
  const [source, setSource] = useState(atom?.source ?? ATOM_SOURCES.NOTE);
  const [status, setStatus] = useState(atom?.status ?? ATOM_STATUSES.COMPLETED);
  const [recordingStatus, setRecordingStatus] = useState(
    atom?.recording_status ?? ATOM_RECORDING_STATUSES.IDLE,
  );
  const [categoryId, setCategoryId] = useState(atom?.category_id ?? "");
  const [keywordsText, setKeywordsText] = useState(
    atom?.keywords?.join(", ") ?? "",
  );
  const [note, setNote] = useState(atom?.note ?? "");
  const [revokeShare, setRevokeShare] = useState(false);

  const sourceOptions = useMemo(
    () => [
      {
        value: ATOM_SOURCES.NOTE,
        label: t(AppLocales.Admin.Operations.Source.Note),
      },
      {
        value: ATOM_SOURCES.MEETING,
        label: t(AppLocales.Admin.Operations.Source.Meeting),
      },
      {
        value: ATOM_SOURCES.ASSET,
        label: t(AppLocales.Admin.Operations.Source.Asset),
      },
      {
        value: ATOM_SOURCES.URL,
        label: t(AppLocales.Admin.Operations.Source.Url),
      },
      {
        value: ATOM_SOURCES.SHARE,
        label: t(AppLocales.Admin.Operations.Source.Share),
      },
    ],
    [],
  );

  const statusOptions = useMemo(
    () => [
      {
        value: ATOM_STATUSES.DRAFT,
        label: t(AppLocales.Admin.Operations.Status.Draft),
      },
      {
        value: ATOM_STATUSES.PROCESSING,
        label: t(AppLocales.Admin.Operations.Status.Processing),
      },
      {
        value: ATOM_STATUSES.COMPLETED,
        label: t(AppLocales.Admin.Operations.Status.Completed),
      },
      {
        value: ATOM_STATUSES.FAILED,
        label: t(AppLocales.Admin.Operations.Status.Failed),
      },
    ],
    [],
  );

  const recordingStatusOptions = useMemo(
    () => [
      {
        value: ATOM_RECORDING_STATUSES.IDLE,
        label: t(AppLocales.Admin.Operations.Status.Idle),
      },
      {
        value: ATOM_RECORDING_STATUSES.RECORDING,
        label: t(AppLocales.Admin.Operations.Status.Recording),
      },
      {
        value: ATOM_RECORDING_STATUSES.PAUSED,
        label: t(AppLocales.Admin.Operations.Status.Paused),
      },
      {
        value: ATOM_RECORDING_STATUSES.PROCESSING,
        label: t(AppLocales.Admin.Operations.Status.Processing),
      },
      {
        value: ATOM_RECORDING_STATUSES.COMPLETED,
        label: t(AppLocales.Admin.Operations.Status.Completed),
      },
    ],
    [],
  );

  const categoryOptions = useMemo(
    () => [
      {
        value: "",
        label: t(AppLocales.Admin.Operations.Atoms.Form.NoCategoryOption),
      },
      ...categories.map((cat) => ({
        value: cat.id,
        label: cat.user_email ? `${cat.name} (${cat.user_email})` : cat.name,
      })),
    ],
    [categories],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;

    const keywords = keywordsText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    onSubmit({
      title: title.trim(),
      source,
      status,
      recording_status: recordingStatus,
      category_id: categoryId || null,
      keywords,
      note: note.trim(),
      revoke_share:
        mode === ADMIN_ACTIONS.EDIT && revokeShare ? true : undefined,
    });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <TextInput
            label={t(AppLocales.Admin.Operations.Atoms.Table.Title)}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <Dropdown
          label={t(AppLocales.Admin.Operations.Atoms.Table.Source)}
          options={sourceOptions}
          value={source}
          onValueChange={setSource}
        />

        <Dropdown
          label={t(AppLocales.Admin.Operations.Atoms.Table.Status)}
          options={statusOptions}
          value={status}
          onValueChange={setStatus}
        />

        <Dropdown
          label={t(AppLocales.Admin.Operations.Atoms.RecordingStatus)}
          options={recordingStatusOptions}
          value={recordingStatus}
          onValueChange={setRecordingStatus}
        />

        <Dropdown
          label={t(AppLocales.Admin.Operations.Atoms.Neuron)}
          options={categoryOptions}
          value={categoryId}
          onValueChange={setCategoryId}
        />

        <div className="md:col-span-2">
          <TextInput
            label={t(AppLocales.Admin.Operations.Atoms.Form.KeywordsLabel)}
            placeholder={t(
              AppLocales.Admin.Operations.Atoms.Form.KeywordsPlaceholder,
            )}
            value={keywordsText}
            onChange={(e) => setKeywordsText(e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <TextArea
            label={t(AppLocales.Admin.Operations.Atoms.Note)}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={6}
          />
        </div>

        {mode === ADMIN_ACTIONS.EDIT && atom?.shared && (
          <div className="md:col-span-2">
            <Toggle
              checked={revokeShare}
              onCheckedChange={setRevokeShare}
              label={t(AppLocales.Admin.Operations.Atoms.Form.RevokeShareLabel)}
              description={t(
                AppLocales.Admin.Operations.Atoms.Form.RevokeShareHint,
              )}
            />
          </div>
        )}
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
