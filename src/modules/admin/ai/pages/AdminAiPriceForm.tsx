// src/modules/admin/ai/pages/AdminAiPriceForm.tsx

import React, { useState } from "react";
import { AppLocales, t } from "../../../../locales";
import {
  FormActionRow,
  FormContainer,
  NumberInput,
  TextInput,
} from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import { AI_PRICING_CONSTANTS, DEFAULT_AI_PROVIDER } from "../constants";
import type { IAdminAiPrice, IAdminAiPriceFormValues } from "../types";

interface IAdminAiPriceFormProps {
  mode: typeof ADMIN_ACTIONS.CREATE | typeof ADMIN_ACTIONS.EDIT;
  price?: IAdminAiPrice | null;
  onSubmit: (values: IAdminAiPriceFormValues) => void;
  onCancel: () => void;
}

export const AdminAiPriceForm: React.FC<IAdminAiPriceFormProps> = ({
  mode,
  price,
  onSubmit,
  onCancel,
}) => {
  const [provider, setProvider] = useState(
    price?.provider ?? DEFAULT_AI_PROVIDER,
  );
  const [model, setModel] = useState(price?.model ?? "");
  const [currency, setCurrency] = useState(
    price?.currency ?? AI_PRICING_CONSTANTS.CURRENCY,
  );
  const [inputCost, setInputCost] = useState<number | undefined>(
    price?.input_cost_per_million ?? 0,
  );
  const [cachedCost, setCachedCost] = useState<number | undefined>(
    price?.cached_cost_per_million ?? 0,
  );
  const [outputCost, setOutputCost] = useState<number | undefined>(
    price?.output_cost_per_million ?? 0,
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!provider.trim() || !model.trim()) return;

    onSubmit({
      provider: provider.trim().toLowerCase(),
      model: model.trim(),
      currency: currency.trim().toLowerCase() || AI_PRICING_CONSTANTS.CURRENCY,
      input_cost_per_million: inputCost ?? 0,
      cached_cost_per_million: cachedCost ?? 0,
      output_cost_per_million: outputCost ?? 0,
    });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-3">
        <TextInput
          label={t(AppLocales.Admin.Ai.PriceForm.ProviderLabel)}
          value={provider}
          placeholder={t(AppLocales.Admin.Ai.PriceForm.ProviderPlaceholder)}
          onChange={(e) => setProvider(e.target.value)}
          required
        />

        <TextInput
          label={t(AppLocales.Admin.Ai.PriceForm.ModelLabel)}
          value={model}
          placeholder={t(AppLocales.Admin.Ai.PriceForm.ModelPlaceholder)}
          onChange={(e) => setModel(e.target.value)}
          required
        />

        <TextInput
          label={t(AppLocales.Admin.Ai.PriceForm.CurrencyLabel)}
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          required
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <NumberInput
          label={t(AppLocales.Admin.Ai.PriceForm.InputCostLabel)}
          value={inputCost}
          onChange={(val) => setInputCost(val)}
          min={0}
          step={0.000001}
          allowDecimals
          prefix={AI_PRICING_CONSTANTS.CURRENCY_SYMBOL}
          required
        />

        <NumberInput
          label={t(AppLocales.Admin.Ai.PriceForm.CachedCostLabel)}
          value={cachedCost}
          onChange={(val) => setCachedCost(val)}
          min={0}
          step={0.000001}
          allowDecimals
          prefix={AI_PRICING_CONSTANTS.CURRENCY_SYMBOL}
          required
        />

        <NumberInput
          label={t(AppLocales.Admin.Ai.PriceForm.OutputCostLabel)}
          value={outputCost}
          onChange={(val) => setOutputCost(val)}
          min={0}
          step={0.000001}
          allowDecimals
          prefix={AI_PRICING_CONSTANTS.CURRENCY_SYMBOL}
          required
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
