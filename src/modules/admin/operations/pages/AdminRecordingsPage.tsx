// src/modules/admin/operations/pages/AdminRecordingsPage.tsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { iconsLib } from "../../../../assets";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import {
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
  ADMIN_OPERATIONS_DEFAULTS,
  ADMIN_OPERATIONS_FILTERS,
  ADMIN_RECORDING_COLUMNS,
  ADMIN_RECORDING_SORT_KEYS,
  RECORDING_STATUSES,
} from "../constants";
import { formatDurationSeconds } from "../helpers/durationFormat.helper";
import OperationsController from "../operations.controller";
import type { IAdminRecording } from "../types";

interface IAdminRecordingsPageProps {
  view?: TAdminViewMode;
}

type TRecordingLifecycleAction =
  | typeof ADMIN_ACTIONS.DISCARD
  | typeof ADMIN_ACTIONS.UNDISCARD
  | typeof ADMIN_ACTIONS.DESTROY;

export const AdminRecordingsPage: React.FC<IAdminRecordingsPageProps> = ({
  view = ADMIN_VIEW_MODES.ACTIVE,
}) => {
  const isActive = view === ADMIN_VIEW_MODES.ACTIVE;
  useDocumentTitle(
    `${t(
      isActive
        ? AppLocales.Admin.Operations.Recordings.Title
        : AppLocales.Admin.Operations.Recordings.RecycleTitle,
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
  const searchQuery =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.SEARCH) || "";
  const [searchInput, setSearchInput] = useState(searchQuery);

  const { sortBy, sortOrder, handleSort } = useSort({
    defaultSortBy: isActive
      ? ADMIN_RECORDING_SORT_KEYS.CREATED_AT
      : ADMIN_RECORDING_SORT_KEYS.DISCARDED_AT,
    defaultSortOrder: SORT_ORDERS.DESC,
  });

  const { can, isLoading: permissionsLoading } = usePermissions();
  const { setLoading, isLoading } = useLoading();
  const toast = useToast();

  const [recordings, setRecordings] = useState<IAdminRecording[]>([]);
  const [pagination, setPagination] = useState<IApiPagination | null>(null);
  const [error, setError] = useState("");
  const [actionTarget, setActionTarget] = useState<IAdminRecording | null>(
    null,
  );
  const [lifecycleAction, setLifecycleAction] =
    useState<TRecordingLifecycleAction | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFilters = useCallback(
    (updates: { page?: number; status?: string; search?: string }) => {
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

  const loadRecordings = useCallback(async () => {
    if (!can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.RECORDINGS)) return;

    setLoading(true);
    setError("");
    const result = await OperationsController.getRecordings({
      page,
      limit: ADMIN_PAGE_SIZE,
      discarded: isActive ? undefined : "true",
      status: statusFilter || undefined,
      search: searchQuery.trim() || undefined,
      sort_by: sortBy,
      sort_order: sortOrder,
    });

    if (result.success) {
      setRecordings(result.recordings);
      setPagination(result.pagination);
    } else {
      setError(
        result.error || t(AppLocales.Admin.Operations.Errors.LoadRecordings),
      );
    }
    setLoading(false);
  }, [can, isActive, page, searchQuery, setLoading, sortBy, sortOrder, statusFilter]);

  useEffect(() => {
    if (permissionsLoading) return;
    const timeoutId = window.setTimeout(() => {
      void loadRecordings();
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadRecordings, permissionsLoading]);

  const handleConfirmAction = async () => {
    if (!actionTarget || !lifecycleAction) return;
    setIsSubmitting(true);

    const res =
      lifecycleAction === ADMIN_ACTIONS.DISCARD
        ? await OperationsController.discardRecording(actionTarget.id)
        : lifecycleAction === ADMIN_ACTIONS.UNDISCARD
          ? await OperationsController.undiscardRecording(actionTarget.id)
          : await OperationsController.deleteRecording(actionTarget.id);

    setIsSubmitting(false);

    if (res.success) {
      const removedId = actionTarget.id;
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      setActionTarget(null);
      setLifecycleAction(null);
      setRecordings((prev) => prev.filter((item) => item.id !== removedId));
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

  const columns: IAdminTableColumn<IAdminRecording>[] = [
    {
      key: ADMIN_RECORDING_COLUMNS.TITLE,
      header: t(AppLocales.Admin.Operations.Recordings.Table.Title),
      sortKey: ADMIN_RECORDING_SORT_KEYS.TITLE,
      render: (rec) => (
        <div className="max-w-72">
          <div className="truncate font-semibold text-base-content">
            {rec.title ||
              rec.atom_title ||
              t(AppLocales.Admin.Operations.Recordings.Untitled)}
          </div>
          {rec.atom_title && rec.title && (
            <div className="truncate text-caption text-base-content opacity-60">
              {rec.atom_title}
            </div>
          )}
        </div>
      ),
    },
    {
      key: ADMIN_RECORDING_COLUMNS.OWNER,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Owner),
      render: (rec) => (
        <span className="text-body-s text-base-content">
          {rec.user_email || rec.user_name || "-"}
        </span>
      ),
    },
    {
      key: ADMIN_RECORDING_COLUMNS.STATUS,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Status),
      sortKey: ADMIN_RECORDING_SORT_KEYS.STATUS,
      render: (rec) => (
        <StatusBadge status={rec.status} label={rec.status.toUpperCase()} />
      ),
    },
    {
      key: ADMIN_RECORDING_COLUMNS.DURATION,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Duration),
      sortKey: ADMIN_RECORDING_SORT_KEYS.DURATION,
      render: (rec) => (
        <span className="font-mono text-caption text-base-content/80">
          {formatDurationSeconds(rec.duration_secs)}
        </span>
      ),
    },
    {
      key: ADMIN_RECORDING_COLUMNS.TRANSCRIPT,
      header: t(AppLocales.Admin.Operations.Recordings.Table.Transcript),
      render: (rec) => (
        <span className="font-mono text-caption text-base-content opacity-70">
          {rec.transcript_chunks_count} ·{" "}
          {rec.transcript_chars_count.toLocaleString()}
        </span>
      ),
    },
    isActive
      ? {
          key: ADMIN_RECORDING_COLUMNS.CREATED_AT,
          header: t(AppLocales.Admin.Common.Detail.Created),
          sortKey: ADMIN_RECORDING_SORT_KEYS.CREATED_AT,
          render: (rec) => (
            <DateTime value={rec.created_at} format={DateTimeFormats.ADMIN} />
          ),
        }
      : {
          key: ADMIN_RECORDING_COLUMNS.DISCARDED_AT,
          header: t(AppLocales.Admin.Common.Table.DiscardedAt),
          sortKey: ADMIN_RECORDING_SORT_KEYS.DISCARDED_AT,
          render: (rec) =>
            rec.discarded_at ? (
              <DateTime
                value={rec.discarded_at}
                format={DateTimeFormats.ADMIN}
              />
            ) : (
              "-"
            ),
        },
    {
      key: ADMIN_RECORDING_COLUMNS.ACTIONS,
      header: "",
      render: (rec) => {
        const actions: IAdminTableAction[] = [
          {
            type: ADMIN_ACTIONS.INSPECT,
            onClick: () =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.RECORDING_DETAIL,
                  rec.id,
                ),
              ),
          },
        ];

        if (isActive && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.RECORDINGS)) {
          actions.push({
            type: ADMIN_ACTIONS.EDIT,
            onClick: () =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.RECORDING_EDIT,
                  rec.id,
                ),
              ),
          });
        }

        if (can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.RECORDINGS)) {
          if (isActive) {
            actions.push({
              type: ADMIN_ACTIONS.DISCARD,
              onClick: () => {
                setActionTarget(rec);
                setLifecycleAction(ADMIN_ACTIONS.DISCARD);
              },
            });
          } else {
            actions.push(
              {
                type: ADMIN_ACTIONS.UNDISCARD,
                onClick: () => {
                  setActionTarget(rec);
                  setLifecycleAction(ADMIN_ACTIONS.UNDISCARD);
                },
              },
              {
                type: ADMIN_ACTIONS.DESTROY,
                onClick: () => {
                  setActionTarget(rec);
                  setLifecycleAction(ADMIN_ACTIONS.DESTROY);
                },
              },
            );
          }
        }

        return (
          <AdminTableActions
            actions={actions}
            resource={ADMIN_RESOURCES.RECORDINGS}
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
            ? AppLocales.Admin.Operations.Recordings.Title
            : AppLocales.Admin.Operations.Recordings.RecycleTitle,
        )}
        description={t(AppLocales.Admin.Operations.Recordings.Description)}
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.RECORDINGS) && (
            <Tabs
              value={view}
              onChange={(tab) => {
                navigate(
                  tab === ADMIN_VIEW_MODES.ACTIVE
                    ? AppRoutes.client.protected.admin.RECORDINGS
                    : AppRoutes.client.protected.admin.RECORDINGS_RECYCLE_BIN,
                );
                updateFilters({ page: 1 });
              }}
              items={[
                {
                  value: ADMIN_VIEW_MODES.ACTIVE,
                  label: t(AppLocales.Admin.Operations.Tabs.Active),
                  icon: iconsLib.microphone,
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
                options={statusOptions}
                value={statusFilter}
                onValueChange={(val) => updateFilters({ status: val, page: 1 })}
              />
            </div>
            <div className="w-full sm:w-64">
              <SearchInput
                placeholder={t(
                  AppLocales.Admin.Operations.Recordings.SearchPlaceholder,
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
      ) : !isLoading && recordings.length === 0 ? (
        <AdminState
          icon={iconsLib.microphone}
          title={t(AppLocales.Admin.Common.State.EmptyTitle)}
          message={t(AppLocales.Admin.Common.State.EmptyDesc)}
        />
      ) : (
        <>
          <AdminTable
            columns={columns}
            records={recordings}
            getRowKey={(rec) => rec.id}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onRowClick={(rec) =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.RECORDING_DETAIL,
                  rec.id,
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

export default AdminRecordingsPage;
