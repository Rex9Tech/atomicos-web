// src/modules/admin/operations/pages/AdminContactsPage.tsx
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
  ADMIN_CONTACT_COLUMNS,
  ADMIN_CONTACT_SORT_KEYS,
  ADMIN_OPERATIONS_DEFAULTS,
  ADMIN_OPERATIONS_FILTERS,
  CONTACT_LINKED_FILTERS,
} from "../constants";
import OperationsController from "../operations.controller";
import type { IAdminContact } from "../types";

interface IAdminContactsPageProps {
  view?: TAdminViewMode;
}

type TContactLifecycleAction =
  | typeof ADMIN_ACTIONS.DISCARD
  | typeof ADMIN_ACTIONS.UNDISCARD
  | typeof ADMIN_ACTIONS.DESTROY;

export const AdminContactsPage: React.FC<IAdminContactsPageProps> = ({
  view = ADMIN_VIEW_MODES.ACTIVE,
}) => {
  const isActive = view === ADMIN_VIEW_MODES.ACTIVE;
  useDocumentTitle(
    `${t(
      isActive
        ? AppLocales.Admin.Operations.Contacts.Title
        : AppLocales.Admin.Operations.Contacts.RecycleTitle,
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
  const linkedFilter =
    searchParams.get(ADMIN_OPERATIONS_FILTERS.LINKED) || "";
  const [searchInput, setSearchInput] = useState(searchQuery);

  const { sortBy, sortOrder, handleSort } = useSort({
    defaultSortBy: isActive
      ? ADMIN_CONTACT_SORT_KEYS.CREATED_AT
      : ADMIN_CONTACT_SORT_KEYS.DISCARDED_AT,
    defaultSortOrder: SORT_ORDERS.DESC,
  });

  const { can, isLoading: permissionsLoading } = usePermissions();
  const { setLoading, isLoading } = useLoading();
  const toast = useToast();

  const [contacts, setContacts] = useState<IAdminContact[]>([]);
  const [pagination, setPagination] = useState<IApiPagination | null>(null);
  const [error, setError] = useState("");

  const [actionTarget, setActionTarget] = useState<IAdminContact | null>(null);
  const [lifecycleAction, setLifecycleAction] =
    useState<TContactLifecycleAction | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFilters = useCallback(
    (updates: { page?: number; search?: string; linked?: string }) => {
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

  const loadContacts = useCallback(async () => {
    if (!can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.CONTACTS)) return;

    setLoading(true);
    setError("");
    const result = await OperationsController.getContacts({
      page,
      limit: ADMIN_PAGE_SIZE,
      discarded: isActive ? undefined : "true",
      linked: linkedFilter || undefined,
      search: searchQuery.trim() || undefined,
      sort_by: sortBy,
      sort_order: sortOrder,
    });

    if (result.success) {
      setContacts(result.contacts);
      setPagination(result.pagination);
    } else {
      setError(
        result.error || t(AppLocales.Admin.Operations.Errors.LoadContacts),
      );
    }
    setLoading(false);
  }, [
    can,
    isActive,
    linkedFilter,
    page,
    searchQuery,
    setLoading,
    sortBy,
    sortOrder,
  ]);

  useEffect(() => {
    if (permissionsLoading) return;
    const timeoutId = window.setTimeout(() => {
      void loadContacts();
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadContacts, permissionsLoading]);

  const handleConfirmAction = async () => {
    if (!actionTarget || !lifecycleAction) return;
    setIsSubmitting(true);

    const res =
      lifecycleAction === ADMIN_ACTIONS.DISCARD
        ? await OperationsController.discardContact(actionTarget.id)
        : lifecycleAction === ADMIN_ACTIONS.UNDISCARD
          ? await OperationsController.undiscardContact(actionTarget.id)
          : await OperationsController.deleteContact(actionTarget.id);

    setIsSubmitting(false);

    if (res.success) {
      const removedId = actionTarget.id;
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      setActionTarget(null);
      setLifecycleAction(null);
      setContacts((prev) => prev.filter((item) => item.id !== removedId));
      setPagination((prev) =>
        prev
          ? { ...prev, total_count: Math.max(0, prev.total_count - 1) }
          : prev,
      );
    } else if (res.error) {
      toast.error(res.error);
    }
  };

  const linkedOptions = useMemo(
    () => [
      {
        value: "",
        label: t(AppLocales.Admin.Operations.Contacts.FilterAllLinked),
      },
      {
        value: CONTACT_LINKED_FILTERS.LINKED,
        label: t(AppLocales.Admin.Operations.Contacts.FilterLinked),
      },
      {
        value: CONTACT_LINKED_FILTERS.UNLINKED,
        label: t(AppLocales.Admin.Operations.Contacts.FilterUnlinked),
      },
    ],
    [],
  );

  const columns: IAdminTableColumn<IAdminContact>[] = [
    {
      key: ADMIN_CONTACT_COLUMNS.CONTACT,
      header: t(AppLocales.Admin.Operations.Contacts.Table.Contact),
      sortKey: ADMIN_CONTACT_SORT_KEYS.DISPLAY_NAME,
      render: (contact) => (
        <div className="max-w-72">
          <div className="truncate font-semibold text-base-content">
            {contact.resolved_display_name}
          </div>
          <div className="truncate text-caption text-base-content opacity-60">
            {contact.email || "-"}
          </div>
        </div>
      ),
    },
    {
      key: ADMIN_CONTACT_COLUMNS.OWNER,
      header: t(AppLocales.Admin.Operations.Atoms.Table.Owner),
      render: (contact) => (
        <span className="text-body-s text-base-content">
          {contact.user_email || contact.user_name || contact.user_id}
        </span>
      ),
    },
    {
      key: ADMIN_CONTACT_COLUMNS.LINKED_USER,
      header: t(AppLocales.Admin.Operations.Contacts.Table.LinkedAccount),
      render: (contact) =>
        contact.linked ? (
          <div className="space-y-0.5">
            <Badge variant={BadgeVariants.SUCCESS} size={ComponentSizes.XS}>
              {t(AppLocales.Admin.Operations.Contacts.LinkedBadge)}
            </Badge>
            {contact.linked_user_email && (
              <div className="truncate text-caption text-base-content opacity-60">
                {contact.linked_user_email}
              </div>
            )}
          </div>
        ) : (
          <Badge variant={BadgeVariants.DEFAULT} size={ComponentSizes.XS}>
            {t(AppLocales.Admin.Operations.Contacts.ExternalBadge)}
          </Badge>
        ),
    },
    {
      key: ADMIN_CONTACT_COLUMNS.ATOMS_COUNT,
      header: t(AppLocales.Admin.Operations.Contacts.Table.AtomsCount),
      render: (contact) => (
        <span className="font-mono text-body-s font-semibold tabular-nums text-primary">
          {contact.atoms_count}
        </span>
      ),
    },
    {
      key: ADMIN_CONTACT_COLUMNS.LAST_MET_AT,
      header: t(AppLocales.Admin.Operations.Contacts.Table.LastMetAt),
      sortKey: ADMIN_CONTACT_SORT_KEYS.LAST_MET_AT,
      render: (contact) =>
        contact.last_met_at ? (
          <DateTime
            value={contact.last_met_at}
            format={DateTimeFormats.ADMIN}
          />
        ) : (
          "-"
        ),
    },
    isActive
      ? {
          key: ADMIN_CONTACT_COLUMNS.CREATED_AT,
          header: t(AppLocales.Admin.Common.Detail.Created),
          sortKey: ADMIN_CONTACT_SORT_KEYS.CREATED_AT,
          render: (contact) => (
            <DateTime
              value={contact.created_at}
              format={DateTimeFormats.ADMIN}
            />
          ),
        }
      : {
          key: ADMIN_CONTACT_COLUMNS.DISCARDED_AT,
          header: t(AppLocales.Admin.Common.Table.DiscardedAt),
          sortKey: ADMIN_CONTACT_SORT_KEYS.DISCARDED_AT,
          render: (contact) =>
            contact.discarded_at ? (
              <DateTime
                value={contact.discarded_at}
                format={DateTimeFormats.ADMIN}
              />
            ) : (
              "-"
            ),
        },
    {
      key: ADMIN_CONTACT_COLUMNS.ACTIONS,
      header: "",
      render: (contact) => {
        const actions: IAdminTableAction[] = [];

        if (isActive && can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.CONTACTS)) {
          actions.push({
            type: ADMIN_ACTIONS.EDIT,
            onClick: () =>
              navigate(
                AppRoutes.withId(
                  AppRoutes.client.protected.admin.CONTACT_EDIT,
                  contact.id,
                ),
              ),
          });
        }

        if (can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.CONTACTS)) {
          if (isActive) {
            actions.push({
              type: ADMIN_ACTIONS.DISCARD,
              onClick: () => {
                setActionTarget(contact);
                setLifecycleAction(ADMIN_ACTIONS.DISCARD);
              },
            });
          } else {
            actions.push(
              {
                type: ADMIN_ACTIONS.UNDISCARD,
                onClick: () => {
                  setActionTarget(contact);
                  setLifecycleAction(ADMIN_ACTIONS.UNDISCARD);
                },
              },
              {
                type: ADMIN_ACTIONS.DESTROY,
                onClick: () => {
                  setActionTarget(contact);
                  setLifecycleAction(ADMIN_ACTIONS.DESTROY);
                },
              },
            );
          }
        }

        return (
          <AdminTableActions
            actions={actions}
            resource={ADMIN_RESOURCES.CONTACTS}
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
            ? AppLocales.Admin.Operations.Contacts.Title
            : AppLocales.Admin.Operations.Contacts.RecycleTitle,
        )}
        description={t(AppLocales.Admin.Operations.Contacts.Description)}
        action={
          isActive && can(ADMIN_ACTIONS.CREATE, ADMIN_RESOURCES.CONTACTS) ? (
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.PRIMARY}
              size={ButtonSizes.SM}
              onClick={() =>
                navigate(AppRoutes.client.protected.admin.CONTACT_CREATE)
              }
            >
              <iconsLib.plus className="mr-1.5 h-4 w-4 shrink-0" />
              {t(AppLocales.Admin.Operations.Contacts.CreateButton)}
            </Button>
          ) : undefined
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {can(ADMIN_ACTIONS.DELETE, ADMIN_RESOURCES.CONTACTS) && (
            <Tabs
              value={view}
              onChange={(tab) => {
                navigate(
                  tab === ADMIN_VIEW_MODES.ACTIVE
                    ? AppRoutes.client.protected.admin.CONTACTS
                    : AppRoutes.client.protected.admin.CONTACTS_RECYCLE_BIN,
                );
                updateFilters({ page: 1 });
              }}
              items={[
                {
                  value: ADMIN_VIEW_MODES.ACTIVE,
                  label: t(AppLocales.Admin.Operations.Tabs.Active),
                  icon: iconsLib.user,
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
                options={linkedOptions}
                value={linkedFilter}
                onValueChange={(val) => updateFilters({ linked: val, page: 1 })}
              />
            </div>
            <div className="w-full sm:w-72">
              <SearchInput
                placeholder={t(
                  AppLocales.Admin.Operations.Contacts.SearchPlaceholder,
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
      ) : !isLoading && contacts.length === 0 ? (
        <AdminState
          icon={iconsLib.user}
          title={t(AppLocales.Admin.Common.State.EmptyTitle)}
          message={t(AppLocales.Admin.Common.State.EmptyDesc)}
        />
      ) : (
        <>
          <AdminTable
            columns={columns}
            records={contacts}
            getRowKey={(contact) => contact.id}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onRowClick={
              isActive
                ? (contact) =>
                    navigate(
                      AppRoutes.withId(
                        AppRoutes.client.protected.admin.CONTACT_DETAIL,
                        contact.id,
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

export default AdminContactsPage;
