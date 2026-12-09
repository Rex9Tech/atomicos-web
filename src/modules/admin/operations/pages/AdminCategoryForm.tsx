// src/modules/admin/operations/pages/AdminCategoryForm.tsx
import React, { useState } from "react";
import { AppLocales, t } from "../../../../locales";
import {
  FormActionRow,
  FormContainer,
  NumberInput,
  TextArea,
  TextInput,
} from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import type { IAdminCategory, IAdminCategoryPayload } from "../types";

interface IAdminCategoryFormProps {
  mode: typeof ADMIN_ACTIONS.CREATE | typeof ADMIN_ACTIONS.EDIT;
  category?: IAdminCategory | null;
  onSubmit: (values: IAdminCategoryPayload) => void;
  onCancel: () => void;
}

export const AdminCategoryForm: React.FC<IAdminCategoryFormProps> = ({
  mode,
  category,
  onSubmit,
  onCancel,
}) => {
  const [name, setName] = useState(category?.name ?? "");
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [position, setPosition] = useState<number | undefined>(
    category?.position ?? 0,
  );
  const [description, setDescription] = useState(category?.description ?? "");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      slug: slug.trim() || undefined,
      description: description.trim() || undefined,
      position: position ?? 0,
    });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <TextInput
          label={t(AppLocales.Admin.Operations.Categories.Table.Name)}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <TextInput
          label={t(AppLocales.Admin.Operations.Categories.Table.Slug)}
          value={slug}
          placeholder={t(
            AppLocales.Admin.Operations.Categories.SlugPlaceholder,
          )}
          onChange={(e) => setSlug(e.target.value)}
        />

        <NumberInput
          label={t(AppLocales.Admin.Operations.Categories.Table.Position)}
          value={position}
          onChange={(val) => setPosition(val)}
          min={0}
        />

        <div className="md:col-span-2">
          <TextArea
            label={t(AppLocales.Admin.Operations.Categories.DescriptionField)}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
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
