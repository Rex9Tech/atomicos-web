// src/modules/admin/ai/pages/AdminAiPriceDetailPage.tsx

import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { iconsLib } from "../../../../assets";
import {
  Button,
  ButtonSizes,
  ButtonVariants,
  DetailField,
  DetailGrid,
  DetailHeader,
  DetailSection,
} from "../../../../design";
import { usePermissions } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AdminState } from "../../components";
import { ADMIN_ACTIONS, ADMIN_RESOURCES } from "../../constants";
import { useAdminDetail } from "../../hooks/useAdminDetail";
import AiController from "../ai.controller";
import { formatAiCost } from "../helpers/aiCost.helper";
import type { IAdminAiPrice } from "../types";

const loadPrice = async (id: string) => {
  const result = await AiController.getPrice(id);
  return { ...result, record: result.price };
};

export const AdminAiPriceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { can } = usePermissions();

  const { record: price, error } = useAdminDetail<IAdminAiPrice>(id, loadPrice);
  const listPath = AppRoutes.client.protected.admin.AI_PRICES;

  return (
    <div className="space-y-6">
      <DetailHeader
        breadcrumbs={[
          {
            label: t(AppLocales.Admin.Common.Detail.Admin),
            to: AppRoutes.client.protected.admin.HOME,
          },
          { label: t(AppLocales.Admin.Ai.PricesTitle), to: listPath },
          {
            label: price?.model || t(AppLocales.Admin.Common.Detail.Details),
          },
        ]}
        title={price?.model || t(AppLocales.Admin.Ai.PriceDetail.Title)}
        description={t(AppLocales.Admin.Ai.PriceDetail.Description)}
        backTo={listPath}
        icon={iconsLib.banknotes}
        entityId={price?.id}
        timestamps={
          price
            ? {
                createdAt: price.created_at,
                updatedAt: price.updated_at,
              }
            : undefined
        }
        action={
          price && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.AI_PRICES) ? (
            <Button
              size={ButtonSizes.SM}
              variant={ButtonVariants.PRIMARY}
              onClick={() =>
                navigate(
                  AppRoutes.withId(
                    AppRoutes.client.protected.admin.AI_PRICE_EDIT,
                    price.id,
                  ),
                )
              }
            >
              <iconsLib.pencilSquare className="mr-1.5 h-4 w-4" />
              {t(AppLocales.Admin.Common.Actions.Edit)}
            </Button>
          ) : undefined
        }
      />

      {error ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : price ? (
        <div className="space-y-6">
          <DetailSection
            title={t(AppLocales.Admin.Ai.PriceDetail.Overview)}
            icon={iconsLib.banknotes}
          >
            <DetailGrid className="grid-cols-1 sm:grid-cols-3">
              <DetailField
                label={t(AppLocales.Admin.Ai.PricesTable.Provider)}
                value={
                  <span className="badge badge-sm badge-neutral uppercase">
                    {price.provider}
                  </span>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Ai.PricesTable.Model)}
                value={
                  <span className="font-mono text-xs font-semibold text-primary select-all">
                    {price.model}
                  </span>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Ai.PricesTable.Currency)}
                value={
                  <span className="uppercase">{price.currency}</span>
                }
              />
            </DetailGrid>
          </DetailSection>

          <DetailSection
            title={t(AppLocales.Admin.Ai.PriceDetail.Rates)}
            icon={iconsLib.chartBar}
          >
            <DetailGrid className="grid-cols-1 sm:grid-cols-3">
              <DetailField
                label={t(AppLocales.Admin.Ai.PricesTable.InputCost)}
                value={
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {formatAiCost(price.input_cost_per_million, {
                      showCurrency: true,
                    })}{" "}
                    / 1M
                  </span>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Ai.PricesTable.CachedCost)}
                value={
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {formatAiCost(price.cached_cost_per_million, {
                      showCurrency: true,
                    })}{" "}
                    / 1M
                  </span>
                }
              />
              <DetailField
                label={t(AppLocales.Admin.Ai.PricesTable.OutputCost)}
                value={
                  <span className="font-mono text-sm font-semibold tabular-nums text-success">
                    {formatAiCost(price.output_cost_per_million, {
                      showCurrency: true,
                    })}{" "}
                    / 1M
                  </span>
                }
              />
            </DetailGrid>
          </DetailSection>
        </div>
      ) : null}
    </div>
  );
};
