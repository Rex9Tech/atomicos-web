// src/modules/admin/operations/pages/AdminAtomsPage.tsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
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
  Dropdown,
  SearchInput,
  StatusBadge,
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
  ADMIN_ATOM_COLUMNS,
  ADMIN_ATOM_SORT_KEYS,
  ADMIN_OPERATIONS_DEFAULTS,
  ADMIN_OPERATIONS_FILTERS,
  ATOM_SOURCES,
  ATOM_STATUSES,
} from "../constants";
import { formatDurationSeconds } from "../helpers/durationFormat.helper";
import OperationsController from "../operations.controller";
import type { IAdminAtom } from "../types";

interface IAdminAtomsPageProps {
  view?: TAdminViewMode;
}

type TAtomLifecycleAction =
  | typeof ADMIN_ACTIONS.DISCARD
  | typeof ADMIN_ACTIONS.UNDISCARD
  | typeof ADMIN_ACTIONS.DESTROY;

export const AdminAtomsPage: React.FC<IAdminAtomsPageProps> = ({
  view = ADMIN_VIEW_MODES.ACTIVE,
}) => {
  const isActive = view === ADMIN_VIEW_MODES.ACTIVE;
  useDocumentTitle(
    `${t(
      isActive
        ? AppLocales.Admin.Operations.Atoms.Title
        : AppLocales.Admin.Operations.Atoms.RecycleTitle,
    )} | Admin`,
  );

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(
    searchParams.get(ADMIN_OPERATIONS_FILTERS.PAGE) || "1",
    10,
  );
  const statusFilter =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.STATUS) || "";
  const sourceFilter =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.SOURCE) || "";
  const searchQuery =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.SEARCH) || "";
  const [searchInput, setSearchInput] = useState(searchQuery);

  const { sortBy, sortOrder, handleSort } = useSort({
    defaultSortBy: isActive
      ? ADMIN_ATOM_SORT_KEYS.CREATED_AT
      : ADMIN_ATOM_SORT_KEYS.DISCARDED_AT,
    defaultSortOrder: SORT_ORDERS.DESC,
  });

  const { can, isLoading: permissionsLoading } = usePermissions();
  const { setLoading, isLoading } = useLoading();
  const toast = useToast();

  const [atoms, setAtoms] = useState<IAdminAtom[]>([]);
  const [pagination, setPagination] = useState<IApiPagination | null>(null);
  const [error, setError] = useState("");
  const [actionTarget, setActionTarget] = useState<IAdminAtom | null>(null);
  const [lifecycleAction, setLifecycleAction] =
    useState<TAtomLifecycleAction | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFilters = useCallback(
    (updates: {
      page?: number;
      status?: string;
      source?: string;
      search?: string;
    }) => {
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

  const loadAtoms = useCallback(async () => {
    if (!can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.ATOMS)) return;

    setLoading(true);
    setError("");
    const result = await OperationsController.getAtoms({
      page,
      limit: ADMIN_PAGE_SIZE,
      discarded: isActive ? undefined : "true",
      status: statusFilter || undefined,
      source: sourceFilter || undefined,
      search: searchQuery.trim() || undefined,
      sort_by: sortBy,
      sort_order: sortOrder,
    });

    if (result.success) {
      setAtoms(result.atoms);
      setPagination(result.pagination);
    } else {
      setError(result.error || t(AppLocales.Admin.Operations.Errors.LoadAtoms));
    }
    setLoading(false);
  }, [
    can,
    isActive,
    page,
    searchQuery,
    setLoading,
    sortBy,
    sortOrder,
    sourceFilter,
    statusFilter,
  ]);

  useEffect(() => {
    if (permissionsLoading) return;
    const timeoutId = window.setTimeout(() => {
      void loadAtoms();
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadAtoms, permissionsLoading]);

  const handleConfirmAction = async () => {
    if (!actionTarget || !lifecycleAction) return;
    setIsSubmitting(true);

    const res =
      lifecycleAction === ADMIN_ACTIONS.DISCARD
        ? await OperationsController.discardAtom(actionTarget.id)
        : lifecycleAction === ADMIN_ACTIONS.UNDISCARD
          ? await OperationsController.undiscardAtom(actionTarget.id)
          : await OperationsController.deleteAtom(actionTarget.id);

    setIsSubmitting(false);

    if (res.success) {
      const removedId = actionTarget.id;
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      setActionTarget(null);
      setLifecycleAction(null);
      setAtoms((prev) => prev.filter((item) => item.id !== removedId));
      setPagination((prev) =>
        prev
          ? { ...prev, total_count: Math.max(0, prev.total_count - 1) }
          : prev,
      );
    } else if (res.error) {
      toast.error(res.error);
    }
  };

  const statusOptions = useMemo(
    () => [
      {
        value: "",
        label: t(AppLocales.Admin.Operations.Filters.AllStatus),
      },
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

  const sourceOptions = useMemo(
    () => [
      { value: "", label: t(AppLocales.Admin.Operations.Atoms.AllSources) },
      {
        value: ATOM_SOURCES.MEETING,
        label: t(AppLocales.Admin.Operations.Source.Meeting),
      },
      {
        value: ATOM_SOURCES.NOTE,
        label: t(AppLocales.Admin.Operations.Source.Note),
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

  const columns: IAdminTableColumn<IAdminAtom>[] = [
    {
      key: ADMIN_ATOM_COLUMNS.TITLE,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Title),
      sortKey: ADMIN_ATOM_SORT_KEYS.TITLE,
      render: (atom) => (
        <div className="max-w-72">
          <div className="truncate font-semibold text-base-content">
            {atom.title || t(AppLocales.Admin.Operations.Atoms.Untitled)}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-caption text-base-content opacity-60">
            {atom.category_name && (
              <span className="truncate">{atom.category_name}</span>
            )}
            {atom.shared && (
              <Badge variant={BadgeVariants.INFO} size={ComponentSizes.XS}>
                {t(AppLocales.Admin.Operations.Atoms.SharedBadge)}
              </Badge>
            )}
          </div>
        </div>
      ),
    },
    {
      key: ADMIN_ATOM_COLUMNS.OWNER,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Owner),
      render: (atom) => (
        <div className="max-w-48">
          <div className="truncate text-body-s font-medium text-base-content">
            {atom.user_name || atom.user_email || "-"}
          </div>
          {atom.user_name && atom.user_email && (
            <div className="truncate text-caption text-base-content opacity-60">
              {atom.user_email}
            </div>
          )}
        </div>
      ),
    },
    {
      key: ADMIN_ATOM_COLUMNS.SOURCE,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Source),
      sortKey: ADMIN_ATOM_SORT_KEYS.SOURCE,
      render: (atom) => (
        <Badge variant={BadgeVariants.DEFAULT} size={ComponentSizes.XS}>
          {atom.source}
        </Badge>
      ),
    },
    {
      key: ADMIN_ATOM_COLUMNS.STATUS,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Status),
      sortKey: ADMIN_ATOM_SORT_KEYS.STATUS,
      render: (atom) => (
        <StatusBadge status={atom.status} label={atom.status.toUpperCase()} />
      ),
    },
    {
      key: ADMIN_ATOM_COLUMNS.DURATION,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Duration),
      sortKey: ADMIN_ATOM_SORT_KEYS.DURATION,
      render: (atom) => (
        <span className="font-mono text-caption text-base-content/80">
          {formatDurationSeconds(atom.duration_secs)}
        </span>
      ),
    },
    {
      key: ADMIN_ATOM_COLUMNS.OUTPUTS,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Outputs),
      render: (atom) => (
        <span className="font-mono text-caption text-base-content opacity-70">
          {atom.summary_blocks_count}S · {atom.transcript_chunks_count}T ·{" "}
          {atom.assets_count}A
        </span>
      ),
    },
    isActive
      ? {
          key: ADMIN_ATOM_COLUMNS.CREATED_AT,
          header: t(AppLocales.Admin.Common.Detail.Created),
          sortKey: ADMIN_ATOM_SORT_KEYS.CREATED_AT,
          render: (atom) => (
            <DateTime value={atom.created_at} format={DateTimeFormats.ADMIN} />
          ),
        }
      : {
          key: ADMIN_ATOM_COLUMNS.DISCARDED_AT,
          header: t(AppLocales.Admin.Common.Table.DiscardedAt),
          sortKey: ADMIN_ATOM_SORT_KEYS.DISCARDED_AT,
          render: (atom) =>
            atom.discarded_at ? (
              <DateTime
                value={atom.discarded_at}
                format={DateTimeFormats.ADMIN}
              />
            ) : (
              "-"
            ),
        },
    {
      key: ADMIN_ATOM_COLUMNS.ACTIONS,
      header: "",
      render: (atom) => {
        const actions: IAdminTableAction[] = [
          {
            type: ADMIN_ACTIONS.INSPECT,
            onClick: () =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.ATOM_DETAIL,
                  atom.id,
                ),
              ),
          },
        ];

        if (isActive && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.ATOMS)) {
          actions.push({
            type: ADMIN_ACTIONS.EDIT,
            onClick: () =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.ATOM_EDIT,
                  atom.id,
                ),
              ),
          });
        }

        if (can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.ATOMS)) {
          if (isActive) {
            actions.push({
              type: ADMIN_ACTIONS.DISCARD,
              onClick: () => {
                setActionTarget(atom);
                setLifecycleAction(ADMIN_ACTIONS.DISCARD);
              },
            });
          } else {
            actions.push(
              {
                type: ADMIN_ACTIONS.UNDISCARD,
                onClick: () => {
                  setActionTarget(atom);
                  setLifecycleAction(ADMIN_ACTIONS.UNDISCARD);
                },
              },
              {
                type: ADMIN_ACTIONS.DESTROY,
                onClick: () => {
                  setActionTarget(atom);
                  setLifecycleAction(ADMIN_ACTIONS.DESTROY);
                },
              },
            );
          }
        }

        return (
          <AdminTableActions
            actions={actions}
            resource={ADMIN_RESOURCES.ATOMS}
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
            ? AppLocales.Admin.Operations.Atoms.Title
            : AppLocales.Admin.Operations.Atoms.RecycleTitle,
        )}
        description={t(AppLocales.Admin.Operations.Atoms.Description)}
        action={
          isActive && can(ADMIN_ACTIONS.CREATE, ADMIN_RESOURCES.ATOMS) ? (
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.PRIMARY}
              size={ButtonSizes.SM}
              onClick={() =>
                navigate(AppRoutes.client.protected.admin.ATOM_CREATE)
              }
            >
              <iconsLib.plus className="mr-1.5 h-4 w-4" />
              {t(AppLocales.Admin.Operations.Atoms.Form.CreateButton)}
            </Button>
          ) : undefined
        }
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.ATOMS) && (
            <Tabs
              value={view}
              onChange={(tab) => {
                navigate(
                  tab === ADMIN_VIEW_MODES.ACTIVE
                    ? AppRoutes.client.protected.admin.ATOMS
                    : AppRoutes.client.protected.admin.ATOMS_RECYCLE_BIN,
                );
                updateFilters({ page: 1 });
              }}
              items={[
                {
                  value: ADMIN_VIEW_MODES.ACTIVE,
                  label: t(AppLocales.Admin.Operations.Tabs.Active),
                  icon: iconsLib.sparkles,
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

          <div className="flex flex-wrap items-center gap-3">
            <div className="w-44">
              <Dropdown
                options={sourceOptions}
                value={sourceFilter}
                onValueChange={(val) => updateFilters({ source: val, page: 1 })}
              />
            </div>
            <div className="w-44">
              <Dropdown
                options={statusOptions}
                value={statusFilter}
                onValueChange={(val) => updateFilters({ status: val, page: 1 })}
              />
            </div>
            <div className="w-full sm:w-64">
              <SearchInput
                placeholder={t(
                  AppLocales.Admin.Operations.Atoms.SearchPlaceholder,
                )}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onClear={() => setSearchInput("")}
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
      ) : !isLoading && atoms.length === 0 ? (
        <AdminState
          icon={iconsLib.sparkles}
          title={t(AppLocales.Admin.Common.State.EmptyTitle)}
          message={t(AppLocales.Admin.Common.State.EmptyDesc)}
        />
      ) : (
        <>
          <AdminTable
            columns={columns}
            records={atoms}
            getRowKey={(atom) => atom.id}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onRowClick={(atom) =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.ATOM_DETAIL,
                  atom.id,
                ),
              )
            }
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

export default AdminAtomsPage;
