// src/modules/admin/operations/pages/AdminAtomContactsPage.tsx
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
  ADMIN_ATOM_CONTACT_COLUMNS,
  ADMIN_ATOM_CONTACT_SORT_KEYS,
  ADMIN_OPERATIONS_DEFAULTS,
  ADMIN_OPERATIONS_FILTERS,
  CONTACT_RSVP_STATUSES,
  CONTACT_SOURCES,
} from "../constants";
import OperationsController from "../operations.controller";
import type { IAdminAtomContact } from "../types";

interface IAdminAtomContactsPageProps {
  view?: TAdminViewMode;
}

type TAtomContactLifecycleAction =
  | typeof ADMIN_ACTIONS.DISCARD
  | typeof ADMIN_ACTIONS.UNDISCARD
  | typeof ADMIN_ACTIONS.DESTROY;

const sourceLabel = (source: string): string => {
  switch (source) {
    case CONTACT_SOURCES.CALENDAR:
      return t(AppLocales.Admin.Operations.AtomContacts.Sources.Calendar);
    case CONTACT_SOURCES.TRANSCRIPT:
      return t(AppLocales.Admin.Operations.AtomContacts.Sources.Transcript);
    case CONTACT_SOURCES.MANUAL:
      return t(AppLocales.Admin.Operations.AtomContacts.Sources.Manual);
    default:
      return source;
  }
};

const rsvpLabel = (status: string | null): string => {
  switch (status) {
    case CONTACT_RSVP_STATUSES.ACCEPTED:
      return t(AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Accepted);
    case CONTACT_RSVP_STATUSES.TENTATIVE:
      return t(
        AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Tentative,
      );
    case CONTACT_RSVP_STATUSES.DECLINED:
      return t(AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Declined);
    case CONTACT_RSVP_STATUSES.NEEDS_ACTION:
      return t(
        AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.NeedsAction,
      );
    default:
      return "-";
  }
};

const rsvpVariant = (status: string | null) => {
  switch (status) {
    case CONTACT_RSVP_STATUSES.ACCEPTED:
      return BadgeVariants.SUCCESS;
    case CONTACT_RSVP_STATUSES.TENTATIVE:
      return BadgeVariants.WARNING;
    case CONTACT_RSVP_STATUSES.DECLINED:
      return BadgeVariants.ERROR;
    default:
      return BadgeVariants.DEFAULT;
  }
};

export const AdminAtomContactsPage: React.FC<IAdminAtomContactsPageProps> = ({
  view = ADMIN_VIEW_MODES.ACTIVE,
}) => {
  const isActive = view === ADMIN_VIEW_MODES.ACTIVE;
  useDocumentTitle(
    `${t(
      isActive
        ? AppLocales.Admin.Operations.AtomContacts.Title
        : AppLocales.Admin.Operations.AtomContacts.RecycleTitle,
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
  const sourceFilter =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.SOURCE) || "";
  const rsvpFilter =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.RSVP_STATUS) || "";
  const [searchInput, setSearchInput] = useState(searchQuery);

  const { sortBy, sortOrder, handleSort } = useSort({
    defaultSortBy: isActive
      ? ADMIN_ATOM_CONTACT_SORT_KEYS.CREATED_AT
      : ADMIN_ATOM_CONTACT_SORT_KEYS.DISCARDED_AT,
    defaultSortOrder: SORT_ORDERS.DESC,
  });

  const { can, isLoading: permissionsLoading } = usePermissions();
  const { setLoading, isLoading } = useLoading();
  const toast = useToast();

  const [atomContacts, setAtomContacts] = useState<IAdminAtomContact[]>([]);
  const [pagination, setPagination] = useState<IApiPagination | null>(null);
  const [error, setError] = useState("");

  const [actionTarget, setActionTarget] = useState<IAdminAtomContact | null>(
    null,
  );
  const [lifecycleAction, setLifecycleAction] =
    useState<TAtomContactLifecycleAction | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFilters = useCallback(
    (updates: {
      page?: number;
      search?: string;
      source?: string;
      rsvp_status?: string;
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

  const loadAtomContacts = useCallback(async () => {
    if (!can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.ATOM_CONTACTS)) return;

    setLoading(true);
    setError("");
    const result = await OperationsController.getAtomContacts({
      page,
      limit: ADMIN_PAGE_SIZE,
      discarded: isActive ? undefined : "true",
      source: sourceFilter || undefined,
      rsvp_status: rsvpFilter || undefined,
      search: searchQuery.trim() || undefined,
      sort_by: sortBy,
      sort_order: sortOrder,
    });

    if (result.success) {
      setAtomContacts(result.atomContacts);
      setPagination(result.pagination);
    } else {
      setError(
        result.error ||
          t(AppLocales.Admin.Operations.Errors.LoadAtomContacts),
      );
    }
    setLoading(false);
  }, [
    can,
    isActive,
    page,
    rsvpFilter,
    searchQuery,
    setLoading,
    sortBy,
    sortOrder,
    sourceFilter,
  ]);

  useEffect(() => {
    if (permissionsLoading) return;
    const timeoutId = window.setTimeout(() => {
      void loadAtomContacts();
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadAtomContacts, permissionsLoading]);

  const handleConfirmAction = async () => {
    if (!actionTarget || !lifecycleAction) return;
    setIsSubmitting(true);

    const res =
      lifecycleAction === ADMIN_ACTIONS.DISCARD
        ? await OperationsController.discardAtomContact(actionTarget.id)
        : lifecycleAction === ADMIN_ACTIONS.UNDISCARD
          ? await OperationsController.undiscardAtomContact(actionTarget.id)
          : await OperationsController.deleteAtomContact(actionTarget.id);

    setIsSubmitting(false);

    if (res.success) {
      const removedId = actionTarget.id;
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      setActionTarget(null);
      setLifecycleAction(null);
      setAtomContacts((prev) => prev.filter((item) => item.id !== removedId));
      setPagination((prev) =>
        prev
          ? { ...prev, total_count: Math.max(0, prev.total_count - 1) }
          : prev,
      );
    } else if (res.error) {
      toast.error(res.error);
    }
  };

  const sourceOptions = useMemo(
    () => [
      {
        value: "",
        label: t(AppLocales.Admin.Operations.AtomContacts.FilterAllSources),
      },
      {
        value: CONTACT_SOURCES.CALENDAR,
        label: t(AppLocales.Admin.Operations.AtomContacts.Sources.Calendar),
      },
      {
        value: CONTACT_SOURCES.TRANSCRIPT,
        label: t(AppLocales.Admin.Operations.AtomContacts.Sources.Transcript),
      },
      {
        value: CONTACT_SOURCES.MANUAL,
        label: t(AppLocales.Admin.Operations.AtomContacts.Sources.Manual),
      },
    ],
    [],
  );

  const rsvpOptions = useMemo(
    () => [
      {
        value: "",
        label: t(AppLocales.Admin.Operations.AtomContacts.FilterAllRsvp),
      },
      {
        value: CONTACT_RSVP_STATUSES.ACCEPTED,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Accepted,
        ),
      },
      {
        value: CONTACT_RSVP_STATUSES.TENTATIVE,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Tentative,
        ),
      },
      {
        value: CONTACT_RSVP_STATUSES.DECLINED,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.Declined,
        ),
      },
      {
        value: CONTACT_RSVP_STATUSES.NEEDS_ACTION,
        label: t(
          AppLocales.Admin.Operations.AtomContacts.RsvpStatuses.NeedsAction,
        ),
      },
    ],
    [],
  );

  const columns: IAdminTableColumn<IAdminAtomContact>[] = [
    {
      key: ADMIN_ATOM_CONTACT_COLUMNS.ATOM,
      header: t(AppLocales.Admin.Operations.AtomContacts.Table.Atom),
      render: (item) => (
        <div className="max-w-64">
          <div className="truncate font-semibold text-base-content">
            {item.atom_title || item.atom_id}
          </div>
          {item.user_email && (
            <div className="truncate text-caption text-base-content opacity-60">
              {item.user_email}
            </div>
          )}
        </div>
      ),
    },
    {
      key: ADMIN_ATOM_CONTACT_COLUMNS.CONTACT,
      header: t(AppLocales.Admin.Operations.AtomContacts.Table.Contact),
      render: (item) => (
        <div className="max-w-64">
          <div className="truncate font-medium text-base-content">
            {item.contact_display_name ||
              item.contact_email ||
              item.contact_id}
          </div>
          {item.contact_email && (
            <div className="truncate text-caption text-base-content opacity-60">
              {item.contact_email}
            </div>
          )}
        </div>
      ),
    },
    {
      key: ADMIN_ATOM_CONTACT_COLUMNS.SOURCE,
      header: t(AppLocales.Admin.Operations.AtomContacts.Table.Source),
      sortKey: ADMIN_ATOM_CONTACT_SORT_KEYS.SOURCE,
      render: (item) => (
        <Badge variant={BadgeVariants.DEFAULT} size={ComponentSizes.XS}>
          {sourceLabel(item.source)}
        </Badge>
      ),
    },
    {
      key: ADMIN_ATOM_CONTACT_COLUMNS.RSVP_STATUS,
      header: t(AppLocales.Admin.Operations.AtomContacts.Table.RsvpStatus),
      sortKey: ADMIN_ATOM_CONTACT_SORT_KEYS.RSVP_STATUS,
      render: (item) => (
        <Badge
          variant={rsvpVariant(item.rsvp_status)}
          size={ComponentSizes.XS}
        >
          {rsvpLabel(item.rsvp_status)}
        </Badge>
      ),
    },
    {
      key: ADMIN_ATOM_CONTACT_COLUMNS.SPEAKER_LABEL,
      header: t(AppLocales.Admin.Operations.AtomContacts.Table.SpeakerLabel),
      sortKey: ADMIN_ATOM_CONTACT_SORT_KEYS.SPEAKER_LABEL,
      render: (item) => (
        <span className="text-body-s text-base-content">
          {item.speaker_label || "-"}
        </span>
      ),
    },
    isActive
      ? {
          key: ADMIN_ATOM_CONTACT_COLUMNS.CREATED_AT,
          header: t(AppLocales.Admin.Common.Detail.Created),
          sortKey: ADMIN_ATOM_CONTACT_SORT_KEYS.CREATED_AT,
          render: (item) => (
            <DateTime value={item.created_at} format={DateTimeFormats.ADMIN} />
          ),
        }
      : {
          key: ADMIN_ATOM_CONTACT_COLUMNS.DISCARDED_AT,
          header: t(AppLocales.Admin.Common.Table.DiscardedAt),
          sortKey: ADMIN_ATOM_CONTACT_SORT_KEYS.DISCARDED_AT,
          render: (item) =>
            item.discarded_at ? (
              <DateTime
                value={item.discarded_at}
                format={DateTimeFormats.ADMIN}
              />
            ) : (
              "-"
            ),
        },
    {
      key: ADMIN_ATOM_CONTACT_COLUMNS.ACTIONS,
      header: "",
      render: (item) => {
        const actions: IAdminTableAction[] = [];

        if (
          isActive &&
          can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.ATOM_CONTACTS)
        ) {
          actions.push({
            type: ADMIN_ACTIONS.EDIT,
            onClick: () =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.ATOM_CONTACT_EDIT,
                  item.id,
                ),
              ),
          });
        }

        if (can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.ATOM_CONTACTS)) {
          if (isActive) {
            actions.push({
              type: ADMIN_ACTIONS.DISCARD,
              onClick: () => {
                setActionTarget(item);
                setLifecycleAction(ADMIN_ACTIONS.DISCARD);
              },
            });
          } else {
            actions.push(
              {
                type: ADMIN_ACTIONS.UNDISCARD,
                onClick: () => {
                  setActionTarget(item);
                  setLifecycleAction(ADMIN_ACTIONS.UNDISCARD);
                },
              },
              {
                type: ADMIN_ACTIONS.DESTROY,
                onClick: () => {
                  setActionTarget(item);
                  setLifecycleAction(ADMIN_ACTIONS.DESTROY);
                },
              },
            );
          }
        }

        return (
          <AdminTableActions
            actions={actions}
            resource={ADMIN_RESOURCES.ATOM_CONTACTS}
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
            ? AppLocales.Admin.Operations.AtomContacts.Title
            : AppLocales.Admin.Operations.AtomContacts.RecycleTitle,
        )}
        description={t(AppLocales.Admin.Operations.AtomContacts.Description)}
        action={
          isActive &&
          can(ADMIN_ACTIONS.CREATE, ADMIN_RESOURCES.ATOM_CONTACTS) ? (
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.PRIMARY}
              size={ButtonSizes.SM}
              onClick={() =>
                navigate(AppRoutes.client.protected.admin.ATOM_CONTACT_CREATE)
              }
            >
              <iconsLib.plus className="mr-1.5 h-4 w-4 shrink-0" />
              {t(AppLocales.Admin.Operations.AtomContacts.CreateButton)}
            </Button>
          ) : undefined
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.ATOM_CONTACTS) && (
            <Tabs
              value={view}
              onChange={(tab) => {
                navigate(
                  tab === ADMIN_VIEW_MODES.ACTIVE
                    ? AppRoutes.client.protected.admin.ATOM_CONTACTS
                    : AppRoutes.client.protected.admin
                        .ATOM_CONTACTS_RECYCLE_BIN,
                );
                updateFilters({ page: 1 });
              }}
              items={[
                {
                  value: ADMIN_VIEW_MODES.ACTIVE,
                  label: t(AppLocales.Admin.Operations.Tabs.Active),
                  icon: iconsLib.userGroup,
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
            <div className="w-40">
              <Dropdown
                options={sourceOptions}
                value={sourceFilter}
                onValueChange={(val) => updateFilters({ source: val, page: 1 })}
              />
            </div>
            <div className="w-40">
              <Dropdown
                options={rsvpOptions}
                value={rsvpFilter}
                onValueChange={(val) =>
                  updateFilters({ rsvp_status: val, page: 1 })
                }
              />
            </div>
            <div className="w-full sm:w-64">
              <SearchInput
                placeholder={t(
                  AppLocales.Admin.Operations.AtomContacts.SearchPlaceholder,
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
      ) : !isLoading && atomContacts.length === 0 ? (
        <AdminState
          icon={iconsLib.userGroup}
          title={t(AppLocales.Admin.Common.State.EmptyTitle)}
          message={t(AppLocales.Admin.Common.State.EmptyDesc)}
        />
      ) : (
        <>
          <AdminTable
            columns={columns}
            records={atomContacts}
            getRowKey={(item) => item.id}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onRowClick={
              isActive
                ? (item) =>
                    navigate(
                      AppRoutes.withId(
                        AppRoutes.client.protected.admin.ATOM_CONTACT_DETAIL,
                        item.id,
                      ),
                    )
                : undefined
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

export default AdminAtomContactsPage;
