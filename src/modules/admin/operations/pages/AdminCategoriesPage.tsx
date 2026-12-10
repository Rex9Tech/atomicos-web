// src/modules/admin/operations/pages/AdminCategoriesPage.tsx
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { iconsLib } from "../../../../assets";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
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
import {
  ADMIN_CATEGORY_COLUMNS,
  ADMIN_CATEGORY_SORT_KEYS,
  ADMIN_OPERATIONS_DEFAULTS,
  ADMIN_OPERATIONS_FILTERS,
} from "../constants";
import OperationsController from "../operations.controller";
import type { IAdminCategory } from "../types";

interface IAdminCategoriesPageProps {
  view?: TAdminViewMode;
}

type TCategoryLifecycleAction =
  | typeof ADMIN_ACTIONS.DISCARD
  | typeof ADMIN_ACTIONS.UNDISCARD
  | typeof ADMIN_ACTIONS.DESTROY;

export const AdminCategoriesPage: React.FC<IAdminCategoriesPageProps> = ({
  view = ADMIN_VIEW_MODES.ACTIVE,
}) => {
  const isActive = view === ADMIN_VIEW_MODES.ACTIVE;
  useDocumentTitle(
    `${t(
      isActive
        ? AppLocales.Admin.Operations.Categories.Title
        : AppLocales.Admin.Operations.Categories.RecycleTitle,
    )} | Admin`,
  );

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(
    searchParams.get(ADMIN_OPERATIONS_FILTERS.PAGE) || "1",
    10,
  );
  const searchQuery =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.SEARCH) || "";
  const [searchInput, setSearchInput] = useState(searchQuery);

  const { sortBy, sortOrder, handleSort } = useSort({
    defaultSortBy: isActive
      ? ADMIN_CATEGORY_SORT_KEYS.POSITION
      : ADMIN_CATEGORY_SORT_KEYS.DISCARDED_AT,
    defaultSortOrder: isActive ? SORT_ORDERS.ASC : SORT_ORDERS.DESC,
  });

  const { can, isLoading: permissionsLoading } = usePermissions();
  const { setLoading, isLoading } = useLoading();
  const toast = useToast();

  const [categories, setCategories] = useState<IAdminCategory[]>([]);
  const [pagination, setPagination] = useState<IApiPagination | null>(null);
  const [error, setError] = useState("");

  const [actionTarget, setActionTarget] = useState<IAdminCategory | null>(null);
  const [lifecycleAction, setLifecycleAction] =
    useState<TCategoryLifecycleAction | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFilters = useCallback(
    (updates: { page?: number; search?: string }) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(updates).forEach(([k, val]) => {
            if (
              val !== undefined &&
              val !== "" &&
              (k !== ADMIN_OPERATIONS_FILTERS.PAGE || val !== 1)
            ) {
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

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== searchQuery) {
        updateFilters({ search: searchInput, page: 1 });
      }
    }, ADMIN_OPERATIONS_DEFAULTS.SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, searchQuery, updateFilters]);

  const loadCategories = useCallback(async () => {
    if (!can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.CATEGORIES)) return;

    setLoading(true);
    setError("");
    const result = await OperationsController.getCategories({
      page,
      limit: ADMIN_PAGE_SIZE,
      discarded: isActive ? undefined : "true",
      search: searchQuery.trim() || undefined,
      sort_by: sortBy,
      sort_order: sortOrder,
    });

    if (result.success) {
      setCategories(result.categories);
      setPagination(result.pagination);
    } else {
      setError(
        result.error || t(AppLocales.Admin.Operations.Errors.LoadCategories),
      );
    }
    setLoading(false);
  }, [can, isActive, page, searchQuery, setLoading, sortBy, sortOrder]);

  useEffect(() => {
    if (permissionsLoading) return;
    const timeoutId = window.setTimeout(() => {
      void loadCategories();
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadCategories, permissionsLoading]);

  const handleConfirmAction = async () => {
    if (!actionTarget || !lifecycleAction) return;
    setIsSubmitting(true);

    const res =
      lifecycleAction === ADMIN_ACTIONS.DISCARD
        ? await OperationsController.discardCategory(actionTarget.id)
        : lifecycleAction === ADMIN_ACTIONS.UNDISCARD
          ? await OperationsController.undiscardCategory(actionTarget.id)
          : await OperationsController.deleteCategory(actionTarget.id);

    setIsSubmitting(false);

    if (res.success) {
      const removedId = actionTarget.id;
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      setActionTarget(null);
      setLifecycleAction(null);
      setCategories((prev) => prev.filter((item) => item.id !== removedId));
      setPagination((prev) =>
        prev
          ? { ...prev, total_count: Math.max(0, prev.total_count - 1) }
          : prev,
      );
    } else if (res.error) {
      toast.error(res.error);
    }
  };

  const columns: IAdminTableColumn<IAdminCategory>[] = [
    {
      key: ADMIN_CATEGORY_COLUMNS.NAME,
      header: t(AppLocales.Admin.Operations.Categories.Table.Name),
      sortKey: ADMIN_CATEGORY_SORT_KEYS.NAME,
      render: (cat) => (
        <div className="max-w-72">
          <div className="truncate font-semibold text-base-content">
            {cat.name}
          </div>
          {cat.description && (
            <div className="truncate text-caption text-base-content opacity-60">
              {cat.description}
            </div>
          )}
        </div>
      ),
    },
    {
      key: ADMIN_CATEGORY_COLUMNS.SLUG,
      header: t(AppLocales.Admin.Operations.Categories.Table.Slug),
      render: (cat) => (
        <Badge variant={BadgeVariants.DEFAULT} size={ComponentSizes.XS}>
          {cat.slug}
        </Badge>
      ),
    },
    {
      key: ADMIN_CATEGORY_COLUMNS.OWNER,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Owner),
      render: (cat) => (
        <span className="text-body-s text-base-content">
          {cat.user_email ||
            cat.user_name ||
            t(AppLocales.Admin.Operations.Categories.GlobalScope)}
        </span>
      ),
    },
    {
      key: ADMIN_CATEGORY_COLUMNS.ATOMS_COUNT,
      header: t(AppLocales.Admin.Operations.Categories.Table.AtomsCount),
      render: (cat) => (
        <span className="font-mono text-body-s font-semibold text-primary">
          {cat.atoms_count}
        </span>
      ),
    },
    {
      key: ADMIN_CATEGORY_COLUMNS.POSITION,
      header: t(AppLocales.Admin.Operations.Categories.Table.Position),
      sortKey: ADMIN_CATEGORY_SORT_KEYS.POSITION,
      render: (cat) => (
        <span className="font-mono text-caption text-base-content opacity-70">
          {cat.position ?? 0}
        </span>
      ),
    },
    isActive
      ? {
          key: ADMIN_CATEGORY_COLUMNS.CREATED_AT,
          header: t(AppLocales.Admin.Common.Detail.Created),
          sortKey: ADMIN_CATEGORY_SORT_KEYS.CREATED_AT,
          render: (cat) => (
            <DateTime value={cat.created_at} format={DateTimeFormats.ADMIN} />
          ),
        }
      : {
          key: ADMIN_CATEGORY_COLUMNS.DISCARDED_AT,
          header: t(AppLocales.Admin.Common.Table.DiscardedAt),
          sortKey: ADMIN_CATEGORY_SORT_KEYS.DISCARDED_AT,
          render: (cat) =>
            cat.discarded_at ? (
              <DateTime
                value={cat.discarded_at}
                format={DateTimeFormats.ADMIN}
              />
            ) : (
              "-"
            ),
        },
    {
      key: ADMIN_CATEGORY_COLUMNS.ACTIONS,
      header: "",
      render: (cat) => {
        const actions: IAdminTableAction[] = [];

        if (isActive && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.CATEGORIES)) {
          actions.push({
            type: ADMIN_ACTIONS.EDIT,
            onClick: () =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.CATEGORY_EDIT,
                  cat.id,
                ),
              ),
          });
        }

        if (can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.CATEGORIES)) {
          if (isActive) {
            actions.push({
              type: ADMIN_ACTIONS.DISCARD,
              onClick: () => {
                setActionTarget(cat);
                setLifecycleAction(ADMIN_ACTIONS.DISCARD);
              },
            });
          } else {
            actions.push(
              {
                type: ADMIN_ACTIONS.UNDISCARD,
                onClick: () => {
                  setActionTarget(cat);
                  setLifecycleAction(ADMIN_ACTIONS.UNDISCARD);
                },
              },
              {
                type: ADMIN_ACTIONS.DESTROY,
                onClick: () => {
                  setActionTarget(cat);
                  setLifecycleAction(ADMIN_ACTIONS.DESTROY);
                },
              },
            );
          }
        }

        return (
          <AdminTableActions
            actions={actions}
            resource={ADMIN_RESOURCES.CATEGORIES}
          />
        );
      },
    },
  ];

  const getDialogText = () => {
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
  };

  const dialogText = getDialogText();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t(
          isActive
            ? AppLocales.Admin.Operations.Categories.Title
            : AppLocales.Admin.Operations.Categories.RecycleTitle,
        )}
        description={t(AppLocales.Admin.Operations.Categories.Description)}
        action={
          isActive && can(ADMIN_ACTIONS.CREATE, ADMIN_RESOURCES.CATEGORIES) ? (
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.PRIMARY}
              size={ButtonSizes.SM}
              onClick={() =>
                navigate(AppRoutes.client.protected.admin.CATEGORY_CREATE)
              }
            >
              <iconsLib.plus className="mr-1.5 h-4 w-4" />
              {t(AppLocales.Admin.Operations.Categories.CreateButton)}
            </Button>
          ) : undefined
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.CATEGORIES) && (
            <Tabs
              value={view}
              onChange={(tab) => {
                navigate(
                  tab === ADMIN_VIEW_MODES.ACTIVE
                    ? AppRoutes.client.protected.admin.CATEGORIES
                    : AppRoutes.client.protected.admin.CATEGORIES_RECYCLE_BIN,
                );
                updateFilters({ page: 1 });
              }}
              items={[
                {
                  value: ADMIN_VIEW_MODES.ACTIVE,
                  label: t(AppLocales.Admin.Operations.Tabs.Active),
                  icon: iconsLib.cube,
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

          <div className="w-full sm:w-72">
            <SearchInput
              placeholder={t(
                AppLocales.Admin.Operations.Categories.SearchPlaceholder,
              )}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onClear={() => setSearchInput("")}
            />
          </div>
        </div>
      </PageHeader>

      {error ? (
        <AdminState
          icon={iconsLib.warning}
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : !isLoading && categories.length === 0 ? (
        <AdminState
          icon={iconsLib.cube}
          title={t(AppLocales.Admin.Common.State.EmptyTitle)}
          message={t(AppLocales.Admin.Common.State.EmptyDesc)}
        />
      ) : (
        <>
          <AdminTable
            columns={columns}
            records={categories}
            getRowKey={(cat) => cat.id}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
          />
          <AdminPagination
            pagination={pagination}
            onPageChange={(nextPage) => updateFilters({ page: nextPage })}
          />
        </>
      )}

      <ConfirmDialog
        isOpen={Boolean(actionTarget && lifecycleAction)}
        title={dialogText.title}
        message={dialogText.message}
        confirmLabel={dialogText.confirmLabel}
        cancelLabel={t(AppLocales.Admin.Common.Actions.Cancel)}
        isDestructive={dialogText.isDestructive}
        isLoading={isSubmitting}
        onClose={() => {
          setActionTarget(null);
          setLifecycleAction(null);
        }}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
};

export default AdminCategoriesPage;
