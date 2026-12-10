// src/modules/admin/ai/pages/AdminAiPricesPage.tsx

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { iconsLib } from "../../../../assets";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import {
  Button,
  ButtonSizes,
  ButtonTypes,
  ButtonVariants,
  DateTime,
  DateTimeFormats,
  Dropdown,
  SearchInput,
  Tabs,
} from "../../../../design";
import {
  SORT_ORDERS,
  useDocumentTitle,
  usePermissions,
  useSort,
} from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import type { IApiPagination } from "../../../../models";
import {
  AdminPagination,
  AdminState,
  AdminTable,
  AdminTableActions,
  ConfirmDialog,
  PageHeader,
  type IAdminTableAction,
  type IAdminTableColumn,
} from "../../components";
import {
  ADMIN_ACTIONS,
  ADMIN_PAGE_SIZE,
  ADMIN_RESOURCES,
  ADMIN_VIEW_MODES,
  type TAdminViewMode,
} from "../../constants";
import AiController from "../ai.controller";
import { ADMIN_AI_PRICE_SORT_KEYS } from "../constants";
import { formatAiCost } from "../helpers/aiCost.helper";
import type { IAdminAiPrice } from "../types";

interface IAdminAiPricesPageProps {
  view?: TAdminViewMode;
}

type TPriceLifecycleAction =
  | typeof ADMIN_ACTIONS.DISCARD
  | typeof ADMIN_ACTIONS.UNDISCARD
  | typeof ADMIN_ACTIONS.DESTROY;

export const AdminAiPricesPage: React.FC<IAdminAiPricesPageProps> = ({
  view = ADMIN_VIEW_MODES.ACTIVE,
}) => {
  const isActive = view === ADMIN_VIEW_MODES.ACTIVE;
  useDocumentTitle(
    `${t(
      isActive
        ? AppLocales.Admin.Ai.PricesTitle
        : AppLocales.Admin.Ai.PricesRecycleTitle,
    )} | Admin`,
  );

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();
  const { setLoading, isLoading } = useLoading();
  const { can } = usePermissions();

  const page = parseInt(searchParams.get("page") || "1", 10);
  const providerFilter = searchParams.get("provider") || "";
  const searchQuery = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(searchQuery);

  const { sortBy, sortOrder, handleSort } = useSort({
    defaultSortBy: isActive
      ? ADMIN_AI_PRICE_SORT_KEYS.PROVIDER
      : ADMIN_AI_PRICE_SORT_KEYS.DISCARDED_AT,
    defaultSortOrder: isActive ? SORT_ORDERS.ASC : SORT_ORDERS.DESC,
  });

  const [prices, setPrices] = useState<IAdminAiPrice[]>([]);
  const [providers, setProviders] = useState<string[]>([]);
  const [pagination, setPagination] = useState<IApiPagination | null>(null);
  const [error, setError] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  const [actionTarget, setActionTarget] = useState<IAdminAiPrice | null>(null);
  const [lifecycleAction, setLifecycleAction] =
    useState<TPriceLifecycleAction | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFilters = useCallback(
    (updates: { page?: number; provider?: string; search?: string }) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(updates).forEach(([k, val]) => {
            if (val !== undefined && val !== "" && (k !== "page" || val !== 1)) {
              next.set(k, String(val));
            } else {
              next.delete(k);
            }
          });
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    setSearchInput(searchQuery);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (searchInput.trim() !== searchQuery) {
        updateFilters({ search: searchInput.trim(), page: 1 });
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput, searchQuery, updateFilters]);

  const loadPrices = useCallback(async () => {
    if (!can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.AI_PRICES)) return;

    setLoading(true);
    setError("");

    const result = await AiController.getPrices({
      page,
      limit: ADMIN_PAGE_SIZE,
      sort_by: sortBy,
      sort_order: sortOrder,
      provider: providerFilter || undefined,
      search: searchQuery || undefined,
      discarded: isActive ? undefined : "true",
    });

    setLoading(false);

    if (result.success) {
      setPrices(result.prices);
      setProviders(result.providers);
      setPagination(result.pagination);
    } else {
      setError(result.error || t(AppLocales.Admin.Ai.Errors.LoadPrices));
    }
  }, [
    can,
    isActive,
    page,
    providerFilter,
    searchQuery,
    setLoading,
    sortBy,
    sortOrder,
  ]);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) {
        void loadPrices();
      }
    });
    return () => {
      active = false;
    };
  }, [loadPrices]);

  const handleSyncPrices = async () => {
    setIsSyncing(true);
    const result = await AiController.syncPrices();
    setIsSyncing(false);

    if (result.success) {
      toast.success(
        t(AppLocales.Admin.Ai.Toasts.PricesSyncSuccess, {
          count: result.syncedCount,
        }),
      );
      void loadPrices();
    } else {
      toast.error(result.error || t(AppLocales.Admin.Ai.Errors.SyncPrices));
    }
  };

  const handleConfirmLifecycle = async () => {
    if (!actionTarget || !lifecycleAction) return;
    setIsSubmitting(true);

    let result: { success: boolean; error?: string };
    let successMessage: string;

    if (lifecycleAction === ADMIN_ACTIONS.DISCARD) {
      result = await AiController.discardPrice(actionTarget.id);
      successMessage = t(AppLocales.Admin.Ai.Toasts.PriceDiscardSuccess);
    } else if (lifecycleAction === ADMIN_ACTIONS.UNDISCARD) {
      result = await AiController.undiscardPrice(actionTarget.id);
      successMessage = t(AppLocales.Admin.Ai.Toasts.PriceRestoreSuccess);
    } else {
      result = await AiController.destroyPrice(actionTarget.id);
      successMessage = t(AppLocales.Admin.Ai.Toasts.PriceDestroySuccess);
    }

    const removedId = actionTarget.id;
    setIsSubmitting(false);
    setActionTarget(null);
    setLifecycleAction(null);

    if (result.success) {
      toast.success(successMessage);
      setPrices((prev) => prev.filter((item) => item.id !== removedId));
      setPagination((prev) =>
        prev
          ? { ...prev, total_count: Math.max(0, prev.total_count - 1) }
          : prev,
      );
    } else {
      toast.error(result.error || t(AppLocales.Admin.Ai.Errors.DeletePrice));
    }
  };

  const providerFilterOptions = useMemo(
    () => [
      { value: "", label: t(AppLocales.Admin.Ai.Filters.AllProviders) },
      ...providers.map((item) => ({
        value: item,
        label: item.toUpperCase(),
      })),
    ],
    [providers],
  );

  const columns: IAdminTableColumn<IAdminAiPrice>[] = useMemo(
    () => [
      {
        key: "provider",
        header: t(AppLocales.Admin.Ai.PricesTable.Provider),
        sortKey: ADMIN_AI_PRICE_SORT_KEYS.PROVIDER,
        render: (price) => (
          <span className="badge badge-sm badge-neutral uppercase">
            {price.provider}
          </span>
        ),
      },
      {
        key: "model",
        header: t(AppLocales.Admin.Ai.PricesTable.Model),
        sortKey: ADMIN_AI_PRICE_SORT_KEYS.MODEL,
        render: (price) => (
          <span className="font-mono text-xs font-semibold text-primary">
            {price.model}
          </span>
        ),
      },
      {
        key: "input_cost",
        header: t(AppLocales.Admin.Ai.PricesTable.InputCost),
        sortKey: ADMIN_AI_PRICE_SORT_KEYS.INPUT_COST,
        render: (price) => (
          <span className="font-mono text-xs tabular-nums">
            {formatAiCost(price.input_cost_per_million)}
          </span>
        ),
      },
      {
        key: "cached_cost",
        header: t(AppLocales.Admin.Ai.PricesTable.CachedCost),
        sortKey: ADMIN_AI_PRICE_SORT_KEYS.CACHED_COST,
        render: (price) => (
          <span className="font-mono text-xs tabular-nums text-base-content/75">
            {formatAiCost(price.cached_cost_per_million)}
          </span>
        ),
      },
      {
        key: "output_cost",
        header: t(AppLocales.Admin.Ai.PricesTable.OutputCost),
        sortKey: ADMIN_AI_PRICE_SORT_KEYS.OUTPUT_COST,
        render: (price) => (
          <span className="font-mono text-xs font-semibold tabular-nums text-success">
            {formatAiCost(price.output_cost_per_million)}
          </span>
        ),
      },
      {
        key: "currency",
        header: t(AppLocales.Admin.Ai.PricesTable.Currency),
        sortKey: ADMIN_AI_PRICE_SORT_KEYS.CURRENCY,
        render: (price) => (
          <span className="text-xs uppercase text-base-content/70">
            {price.currency}
          </span>
        ),
      },
      isActive
        ? {
            key: "updated_at",
            header: t(AppLocales.Admin.Ai.PricesTable.Updated),
            sortKey: ADMIN_AI_PRICE_SORT_KEYS.UPDATED_AT,
            render: (price) =>
              price.updated_at ? (
                <DateTime
                  value={price.updated_at}
                  format={DateTimeFormats.ADMIN}
                />
              ) : (
                "-"
              ),
          }
        : {
            key: "discarded_at",
            header: t(AppLocales.Admin.Ai.PricesTable.Discarded),
            sortKey: ADMIN_AI_PRICE_SORT_KEYS.DISCARDED_AT,
            render: (price) =>
              price.discarded_at ? (
                <DateTime
                  value={price.discarded_at}
                  format={DateTimeFormats.ADMIN}
                />
              ) : (
                "-"
              ),
          },
      {
        key: "actions",
        header: "",
        render: (price) => {
          const actions: IAdminTableAction[] = [];

          if (isActive && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.AI_PRICES)) {
            actions.push({
              type: ADMIN_ACTIONS.EDIT,
              onClick: () =>
                navigate(
                  AppRoutes.withId(
                    AppRoutes.client.protected.admin.AI_PRICE_EDIT,
                    price.id,
                  ),
                ),
            });
          }

          if (can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.AI_PRICES)) {
            if (isActive) {
              actions.push({
                type: ADMIN_ACTIONS.DISCARD,
                onClick: () => {
                  setActionTarget(price);
                  setLifecycleAction(ADMIN_ACTIONS.DISCARD);
                },
              });
            } else {
              actions.push(
                {
                  type: ADMIN_ACTIONS.UNDISCARD,
                  onClick: () => {
                    setActionTarget(price);
                    setLifecycleAction(ADMIN_ACTIONS.UNDISCARD);
                  },
                },
                {
                  type: ADMIN_ACTIONS.DESTROY,
                  onClick: () => {
                    setActionTarget(price);
                    setLifecycleAction(ADMIN_ACTIONS.DESTROY);
                  },
                },
              );
            }
          }

          return (
            <AdminTableActions
              resource={ADMIN_RESOURCES.AI_PRICES}
              actions={actions}
            />
          );
        },
      },
    ],
    [can, isActive, navigate],
  );

  const dialogText = (() => {
    if (lifecycleAction === ADMIN_ACTIONS.UNDISCARD) {
      return {
        title: t(AppLocales.Admin.Common.Confirm.RestoreTitle),
        message: t(AppLocales.Admin.Common.Confirm.RestoreMessage),
        confirmLabel: t(AppLocales.Admin.Common.Actions.Restore),
        isDestructive: false,
      };
    }
    if (lifecycleAction === ADMIN_ACTIONS.DESTROY) {
      return {
        title: t(AppLocales.Admin.Common.Confirm.DestroyTitle),
        message: t(AppLocales.Admin.Common.Confirm.DestroyMessage),
        confirmLabel: t(AppLocales.Admin.Common.Actions.Destroy),
        isDestructive: true,
      };
    }
    return {
      title: t(AppLocales.Admin.Common.Confirm.DiscardTitle),
      message: t(AppLocales.Admin.Common.Confirm.DiscardMessage),
      confirmLabel: t(AppLocales.Admin.Common.Actions.Discard),
      isDestructive: true,
    };
  })();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t(
          isActive
            ? AppLocales.Admin.Ai.PricesTitle
            : AppLocales.Admin.Ai.PricesRecycleTitle,
        )}
        description={t(AppLocales.Admin.Ai.PricesDescription)}
        action={
          isActive ? (
            <div className="flex flex-wrap items-center gap-2">
              {can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.AI_PRICES) && (
                <Button
                  type={ButtonTypes.BUTTON}
                  variant={ButtonVariants.SECONDARY}
                  size={ButtonSizes.SM}
                  disabled={isSyncing}
                  onClick={handleSyncPrices}
                >
                  <iconsLib.arrowPath
                    className={`mr-1.5 h-4 w-4 ${isSyncing ? "animate-spin" : ""}`}
                  />
                  {t(
                    isSyncing
                      ? AppLocales.Admin.Ai.SyncingPrices
                      : AppLocales.Admin.Ai.SyncPrices,
                  )}
                </Button>
              )}
              {can(ADMIN_ACTIONS.CREATE, ADMIN_RESOURCES.AI_PRICES) && (
                <Button
                  type={ButtonTypes.BUTTON}
                  variant={ButtonVariants.PRIMARY}
                  size={ButtonSizes.SM}
                  onClick={() =>
                    navigate(AppRoutes.client.protected.admin.AI_PRICE_CREATE)
                  }
                >
                  <iconsLib.plus className="mr-1.5 h-4 w-4" />
                  {t(AppLocales.Admin.Ai.CreatePrice)}
                </Button>
              )}
            </div>
          ) : undefined
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.AI_PRICES) && (
            <Tabs
              value={view}
              onChange={(tab) => {
                navigate(
                  tab === ADMIN_VIEW_MODES.ACTIVE
                    ? AppRoutes.client.protected.admin.AI_PRICES
                    : AppRoutes.client.protected.admin.AI_PRICES_RECYCLE_BIN,
                );
                updateFilters({ page: 1 });
              }}
              items={[
                {
                  value: ADMIN_VIEW_MODES.ACTIVE,
                  label: t(AppLocales.Admin.Operations.Tabs.Active),
                  icon: iconsLib.banknotes,
                  count: isActive ? pagination?.total_count : undefined,
                },
                {
                  value: ADMIN_VIEW_MODES.DISCARDED,
                  label: t(AppLocales.Admin.Operations.Tabs.RecycleBin),
                  icon: iconsLib.trash,
                  count: !isActive ? pagination?.total_count : undefined,
                },
              ]}
            />
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-64">
              <SearchInput
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onClear={() => setSearchInput("")}
                placeholder={t(AppLocales.Admin.Ai.SearchPrices)}
              />
            </div>
            <div className="w-full sm:w-44">
              <Dropdown
                value={providerFilter}
                onValueChange={(val) =>
                  updateFilters({ provider: val, page: 1 })
                }
                options={providerFilterOptions}
              />
            </div>
          </div>
        </div>
      </PageHeader>

      {error ? (
        <AdminState
          icon={iconsLib.warning}
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : !isLoading && prices.length === 0 ? (
        <AdminState
          icon={iconsLib.banknotes}
          title={t(AppLocales.Admin.Ai.PricesEmpty)}
          message={t(AppLocales.Admin.Common.State.EmptyDesc)}
        />
      ) : (
        <div className="rounded-box border border-base-content/10 bg-base-100 shadow-sm">
          <AdminTable
            columns={columns}
            records={prices}
            getRowKey={(price) => price.id}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onRowClick={
              isActive
                ? (price) =>
                    navigate(
                      AppRoutes.withId(
                        AppRoutes.client.protected.admin.AI_PRICE_DETAIL,
                        price.id,
                      ),
                    )
                : undefined
            }
          />

          {pagination && pagination.total_pages > 1 && (
            <div className="border-t border-base-content/10 p-4">
              <AdminPagination
                pagination={pagination}
                onPageChange={(nextPage) => updateFilters({ page: nextPage })}
              />
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(actionTarget && lifecycleAction)}
        title={dialogText.title}
        message={dialogText.message}
        confirmLabel={dialogText.confirmLabel}
        cancelLabel={t(AppLocales.Admin.Common.Actions.Cancel)}
        isDestructive={dialogText.isDestructive}
        isLoading={isSubmitting}
        onConfirm={handleConfirmLifecycle}
        onClose={() => {
          setActionTarget(null);
          setLifecycleAction(null);
        }}
      />
    </div>
  );
};
