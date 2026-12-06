import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { iconsLib } from "../../../../assets";
import {
  Button,
  ButtonVariants,
  ComponentSizes,
  DateTime,
  DateTimeFormats,
  Dropdown,
  DropdownSizes,
  NumberInput,
  SearchInput,
  TextInput,
  Toggle,
} from "../../../../design";
import { useDocumentTitle, usePermissions } from "../../../../hooks";
import { useLoading, useToast } from "../../../../contexts";
import type { IApiPagination } from "../../../../models";
import { AppLocales, useTranslate } from "../../../../locales";
import {
  ADMIN_ACTIONS,
  ADMIN_PAGE_SIZE,
  ADMIN_RESOURCES,
} from "../../constants";
import {
  AdminKpiCard,
  AdminPagination,
  AdminState,
  AdminTable,
  PageHeader,
  type IAdminTableColumn,
} from "../../components";
import { invalidatePublicSettingsCache } from "../../../landing/helpers/usePublicSettings";
import PaymentController from "../payment.controller";
import { ADMIN_CREDIT_TABLE_KEYS } from "../constants";
import type { IAdminCreditTransaction, IAdminCreditSummary } from "../types";

const KNOWN_SOURCES = [
  "chat",
  "meeting_summary",
  "transcription",
  "signup",
  "feedback_reward",
  "backfill",
  "purchase",
  "admin_adjustment",
] as const;

const KIND_OPTIONS = [
  { value: "", labelKey: "all" as const },
  { value: "spend", labelKey: "spend" as const },
  { value: "grant", labelKey: "grant" as const },
];

export const AdminCreditsPage: React.FC = () => {
  const t = useTranslate();
  useDocumentTitle(`${t(AppLocales.Admin.Credits.Title)} | Admin`);
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page") || 1);
  const kind = params.get("kind") || "";
  const source = params.get("source") || "";
  const search = params.get("search") || "";
  const [searchInput, setSearchInput] = useState(search);
  const [records, setRecords] = useState<IAdminCreditTransaction[]>([]);
  const [summary, setSummary] = useState<IAdminCreditSummary | null>(null);
  const [pagination, setPagination] = useState<IApiPagination | null>(null);
  const [error, setError] = useState("");
  const [freeCreditsEnabled, setFreeCreditsEnabled] = useState(true);
  const [freeCreditsAmount, setFreeCreditsAmount] = useState<number>(10);
  const [feedbackRewardEnabled, setFeedbackRewardEnabled] = useState(false);
  const [feedbackRewardCredits, setFeedbackRewardCredits] =
    useState<number>(0);
  const [creditsPerUsd, setCreditsPerUsd] = useState<number>(30);
  const [subscriptionCreditsRollover, setSubscriptionCreditsRollover] =
    useState(false);
  const [iosStoreUrl, setIosStoreUrl] = useState("");
  const [androidStoreUrl, setAndroidStoreUrl] = useState("");
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const { isLoading, setLoading } = useLoading();
  const toast = useToast();
  const { can, isLoading: permissionsLoading } = usePermissions();

  const update = useCallback(
    (values: Record<string, string | number>) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          Object.entries(values).forEach(([key, value]) =>
            value && value !== 1
              ? next.set(key, String(value))
              : next.delete(key),
          );
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  useEffect(() => {
    const timer = window.setTimeout(
      () =>
        searchInput !== search &&
        update({ search: searchInput.trim(), page: 1 }),
      300,
    );
    return () => window.clearTimeout(timer);
  }, [search, searchInput, update]);

  const sourceLabel = useCallback(
    (value?: string | null) => {
      if (!value) return "—";
      const key = value.startsWith("purchase") ? "purchase" : value;
      const map: Record<string, string> = {
        chat: t(AppLocales.Admin.Credits.Sources.Chat),
        meeting_summary: t(AppLocales.Admin.Credits.Sources.MeetingSummary),
        transcription: "Transcription",
        signup: t(AppLocales.Admin.Credits.Sources.Signup),
        feedback_reward: "Feedback reward",
        backfill: t(AppLocales.Admin.Credits.Sources.Backfill),
        purchase: t(AppLocales.Admin.Credits.Sources.Purchase),
        admin_adjustment: "Admin adjustment",
        other: t(AppLocales.Admin.Credits.Sources.Other),
      };
      return map[key] || key.replace(/_/g, " ");
    },
    [t],
  );

  const loadCredits = useCallback(async () => {
    if (
      permissionsLoading ||
      !can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.CREDITS)
    )
      return;

    setError("");
    setLoading(true);

    const canReadSettings = can(ADMIN_ACTIONS.READ, ADMIN_RESOURCES.SETTINGS);
    try {
      const [listResult, summaryResult, settingsResult] = await Promise.all([
        PaymentController.getCredits({
          page,
          limit: ADMIN_PAGE_SIZE,
          kind: kind || undefined,
          source: source || undefined,
          search: search || undefined,
        }),
        PaymentController.getCreditSummary(),
        canReadSettings
          ? PaymentController.getCreditSettings()
          : Promise.resolve(null),
      ]);

      if (listResult.success) {
        setRecords(listResult.credits);
        setPagination(listResult.pagination);
      } else {
        setError(
          listResult.error || t(AppLocales.Admin.Credits.Errors.Load),
        );
      }

      if (summaryResult.success) {
        setSummary(summaryResult.summary);
      }

      if (settingsResult?.success && settingsResult.settings) {
        setFreeCreditsEnabled(settingsResult.settings.free_credits_enabled);
        setFreeCreditsAmount(settingsResult.settings.free_credits_amount);
        setFeedbackRewardEnabled(
          settingsResult.settings.feedback_reward_enabled ?? true,
        );
        setFeedbackRewardCredits(
          settingsResult.settings.feedback_reward_credits ?? 50,
        );
        setCreditsPerUsd(settingsResult.settings.credits_per_usd ?? 30);
        setSubscriptionCreditsRollover(
          settingsResult.settings.subscription_credits_rollover ?? false,
        );
        setIosStoreUrl(settingsResult.settings.ios_store_url ?? "");
        setAndroidStoreUrl(settingsResult.settings.android_store_url ?? "");
        setSettingsLoaded(true);
      }
    } finally {
      setLoading(false);
    }
  }, [can, kind, page, permissionsLoading, search, setLoading, source, t]);

  const handleSavePromotionSettings = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setSavingSettings(true);
    const result = await PaymentController.updateCreditSettings({
      free_credits_enabled: freeCreditsEnabled,
      free_credits_amount: Math.max(0, Number(freeCreditsAmount || 0)),
      feedback_reward_enabled: feedbackRewardEnabled,
      feedback_reward_credits: Math.max(0, Number(feedbackRewardCredits || 0)),
      credits_per_usd: Math.max(0.0001, Number(creditsPerUsd || 30)),
      subscription_credits_rollover: subscriptionCreditsRollover,
      ios_store_url: iosStoreUrl.trim() || null,
      android_store_url: androidStoreUrl.trim() || null,
    });
    setSavingSettings(false);

    if (result.success) {
      invalidatePublicSettingsCache();
      toast.success("Free credits promotion & store settings saved.");
    } else {
      toast.error(result.error || "Failed to save promotion settings.");
    }
  };

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) {
        void loadCredits();
      }
    });
    return () => {
      active = false;
    };
  }, [loadCredits]);

  const sourceOptions = useMemo(() => {
    const merged = new Set<string>([...KNOWN_SOURCES]);
    if (summary) {
      Object.keys(summary.spend_by_source).forEach((key) =>
        merged.add(key.startsWith("purchase") ? "purchase" : key),
      );
      Object.keys(summary.grant_by_source).forEach((key) => merged.add(key));
    }
    return [...merged];
  }, [summary]);

  const columns: IAdminTableColumn<IAdminCreditTransaction>[] = useMemo(
    () => [
      {
        key: ADMIN_CREDIT_TABLE_KEYS.USER,
        header: t(AppLocales.Admin.Credits.Table.User),
        render: (record) => (
          <div>
            <div className="font-medium">
              {record.username || record.email || "—"}
            </div>
            {record.username && record.email && (
              <div className="text-xs opacity-60">{record.email}</div>
            )}
          </div>
        ),
      },
      {
        key: ADMIN_CREDIT_TABLE_KEYS.MOVEMENT,
        header: t(AppLocales.Admin.Credits.Table.Movement),
        render: (record) => (
          <span
            className={`badge badge-sm ${
              record.kind === "grant" ? "badge-success" : "badge-ghost"
            }`}
          >
            {record.kind === "grant"
              ? t(AppLocales.Admin.Credits.Kinds.Grant)
              : t(AppLocales.Admin.Credits.Kinds.Spend)}
          </span>
        ),
      },
      {
        key: ADMIN_CREDIT_TABLE_KEYS.SOURCE,
        header: t(AppLocales.Admin.Credits.Table.Source),
        render: (record) => sourceLabel(record.source),
      },
      {
        key: ADMIN_CREDIT_TABLE_KEYS.AMOUNT,
        header: t(AppLocales.Admin.Credits.Table.Amount),
        render: (record) => (
          <span
            className={
              record.amount > 0
                ? "text-success font-semibold"
                : "text-error font-semibold"
            }
          >
            {record.amount > 0 ? "+" : ""}
            {record.amount.toLocaleString()}
          </span>
        ),
      },
      {
        key: ADMIN_CREDIT_TABLE_KEYS.USAGE,
        header: "Usage / Cost",
        render: (record) => {
          const meta = record.metadata ?? {};
          const parts: string[] = [];
          const costUsd = Number(meta.cost_usd);
          if (Number.isFinite(costUsd) && costUsd > 0) {
            parts.push(`$${costUsd.toFixed(4)}`);
          }
          const promptTokens = Number(meta.prompt_tokens);
          const completionTokens = Number(meta.completion_tokens);
          if (
            (Number.isFinite(promptTokens) && promptTokens > 0) ||
            (Number.isFinite(completionTokens) && completionTokens > 0)
          ) {
            parts.push(
              `${(promptTokens || 0).toLocaleString()} in / ${(completionTokens || 0).toLocaleString()} out tok`,
            );
          }
          const audioSeconds = Number(meta.audio_seconds);
          if (Number.isFinite(audioSeconds) && audioSeconds > 0) {
            parts.push(`${(audioSeconds / 60).toFixed(1)} min audio`);
          }
          return parts.length > 0 ? (
            <span className="text-xs text-base-content/75">
              {parts.join(" · ")}
            </span>
          ) : (
            <span className="text-xs opacity-40">—</span>
          );
        },
      },
      {
        key: ADMIN_CREDIT_TABLE_KEYS.BALANCE,
        header: t(AppLocales.Admin.Credits.Table.Balance),
        render: (record) => record.balance_after.toLocaleString(),
      },
      {
        key: ADMIN_CREDIT_TABLE_KEYS.DATE,
        header: t(AppLocales.Admin.Credits.Table.Date),
        render: (record) => (
          <DateTime value={record.created_at} format={DateTimeFormats.ADMIN} />
        ),
      },
    ],
    [sourceLabel, t],
  );

  const usageRows = (data?: Record<string, number>) =>
    data
      ? Object.entries(data).sort((a, b) => b[1] - a[1])
      : ([] as [string, number][]);

  const totals = summary?.totals;

  return (
    <div className="space-y-6">
      <PageHeader
        title={t(AppLocales.Admin.Credits.Title)}
        description={t(AppLocales.Admin.Credits.Description)}
      />

      {/* New User Free Credits Promotion & Store Links */}
      {settingsLoaded && (
        <form
          onSubmit={handleSavePromotionSettings}
          className="bg-base-100 rounded-xl border border-base-200 p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-200 pb-4">
            <div>
              <h3 className="text-base font-semibold text-base-content">
                New User Free Credits Promotion
              </h3>
              <p className="text-xs text-base-content/65 mt-0.5">
                Control whether new signups receive free starter credits and how
                many credits are shown on the public landing page.
              </p>
            </div>
            <Toggle
              checked={freeCreditsEnabled}
              onCheckedChange={setFreeCreditsEnabled}
              label={freeCreditsEnabled ? "Promotion ON" : "Promotion OFF"}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <NumberInput
              label="Free credits for new users"
              value={freeCreditsAmount}
              onChange={(val) => setFreeCreditsAmount(val ?? 0)}
              min={0}
              step={1}
              allowDecimals={true}
              allowNegative={false}
              disabled={!freeCreditsEnabled}
              helperText={
                freeCreditsEnabled
                  ? "Granted automatically on signup and displayed on the web landing page (unified decimal credits)."
                  : "Disabled — new users will start with 0 credits and promo banners are hidden."
              }
              fullWidth
            />
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-base-content/80">
                  Feedback reward credits
                </span>
                <Toggle
                  checked={feedbackRewardEnabled}
                  onCheckedChange={setFeedbackRewardEnabled}
                  label={feedbackRewardEnabled ? "ON" : "OFF"}
                />
              </div>
              <NumberInput
                label="Credits per feedback"
                value={feedbackRewardCredits}
                onChange={(val) => setFeedbackRewardCredits(val ?? 0)}
                min={0}
                step={1}
                allowDecimals={true}
                allowNegative={false}
                disabled={!feedbackRewardEnabled}
                helperText={
                  feedbackRewardEnabled
                    ? "One-time unified credits granted when a user submits feedback."
                    : "Disabled — users can still submit feedback without credit reward."
                }
                fullWidth
              />
            </div>
            <NumberInput
              label="Credits per $1 USD"
              value={creditsPerUsd}
              onChange={(val) => setCreditsPerUsd(val ?? 30)}
              min={0.01}
              step={0.01}
              allowDecimals={true}
              allowNegative={false}
              helperText="Dynamic conversion rate from provider API cost ($1 USD) to user credits (default: 30)."
              fullWidth
            />
          </div>

          <div className="border-t border-base-200 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-semibold text-base-content">
                Subscription Credit Renewal Policy
              </h4>
              <p className="text-xs text-base-content/65 mt-0.5">
                {subscriptionCreditsRollover
                  ? "Rollover ON — unused credits carry over and stack onto the new period allowance."
                  : "Reset ON (Default) — unused credits reset at each renewal before granting the new period allowance."}
              </p>
            </div>
            <Toggle
              checked={subscriptionCreditsRollover}
              onCheckedChange={setSubscriptionCreditsRollover}
              label={subscriptionCreditsRollover ? "Rollover ON" : "Reset ON"}
            />
          </div>

          <div className="border-t border-base-200 pt-4 space-y-3">
            <div>
              <h4 className="text-sm font-semibold text-base-content">
                App Store &amp; Platform Links
              </h4>
              <p className="text-xs text-base-content/65 mt-0.5">
                Configure store download URLs displayed on the public landing page.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextInput
                label="Apple App Store URL (optional)"
                placeholder="https://apps.apple.com/..."
                value={iosStoreUrl}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setIosStoreUrl(e.target.value)
                }
                helperText="Leave empty to show 'Coming soon' on the App Store badge."
                fullWidth
              />
              <TextInput
                label="Google Play Store URL (optional)"
                placeholder="https://play.google.com/store/apps/details?id=..."
                value={androidStoreUrl}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setAndroidStoreUrl(e.target.value)
                }
                helperText="Leave empty to show 'Coming soon' on the Google Play badge."
                fullWidth
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              variant={ButtonVariants.PRIMARY}
              size={ComponentSizes.SM}
              disabled={
                savingSettings ||
                !can(ADMIN_ACTIONS.UPDATE, ADMIN_RESOURCES.SETTINGS)
              }
            >
              {savingSettings ? "Saving..." : "Save promotion settings"}
            </Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <AdminKpiCard
          title={t(AppLocales.Admin.Credits.Stats.Granted)}
          value={(totals?.granted ?? 0).toLocaleString()}
          icon={iconsLib.banknotes}
        />
        <AdminKpiCard
          title={t(AppLocales.Admin.Credits.Stats.Spent)}
          value={(totals?.spent ?? 0).toLocaleString()}
          icon={iconsLib.sparkles}
        />
        <AdminKpiCard
          title={t(AppLocales.Admin.Credits.Stats.Outstanding)}
          value={(totals?.outstanding ?? 0).toLocaleString()}
          icon={iconsLib.chartBar}
        />
        <AdminKpiCard
          title={t(AppLocales.Admin.Credits.Stats.Users)}
          value={(totals?.users_with_credits ?? 0).toLocaleString()}
          icon={iconsLib.userGroup}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <AdminKpiCard
          title="Actual AI Cost (USD)"
          value={`$${(totals?.actual_cost_usd ?? 0).toFixed(4)}`}
          icon={iconsLib.banknotes}
        />
        <AdminKpiCard
          title="Prompt Tokens"
          value={(totals?.total_prompt_tokens ?? 0).toLocaleString()}
          icon={iconsLib.sparkles}
        />
        <AdminKpiCard
          title="Completion Tokens"
          value={(totals?.total_completion_tokens ?? 0).toLocaleString()}
          icon={iconsLib.sparkles}
        />
        <AdminKpiCard
          title="Audio Minutes"
          value={`${((totals?.total_audio_seconds ?? 0) / 60).toFixed(1)} min`}
          icon={iconsLib.clock || iconsLib.microphone}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(
          [
            {
              title: t(AppLocales.Admin.Credits.Usage.SpentBySource),
              rows: usageRows(summary?.spend_by_source),
            },
            {
              title: t(AppLocales.Admin.Credits.Usage.GrantedBySource),
              rows: usageRows(summary?.grant_by_source),
            },
          ] as const
        ).map((panel) => (
          <div
            key={panel.title}
            className="bg-base-100 p-4 rounded-xl border border-base-200"
          >
            <h3 className="font-semibold mb-3">{panel.title}</h3>
            {panel.rows.length === 0 ? (
              <div className="text-sm opacity-60">—</div>
            ) : (
              <div className="space-y-2">
                {panel.rows.map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between text-sm"
                  >
                    <span>{sourceLabel(key)}</span>
                    <span className="font-semibold">
                      {value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-base-100 p-4 rounded-xl border border-base-200">
        <div className="w-full sm:w-64">
          <SearchInput
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            onClear={() => setSearchInput("")}
            placeholder={t(AppLocales.Admin.Credits.Search)}
            searchableKeys={[
              t(AppLocales.Admin.Credits.Table.User),
              t(AppLocales.Admin.Credits.Table.Source),
            ]}
          />
        </div>
        <div className="w-full sm:w-44">
          <Dropdown
            size={DropdownSizes.MD}
            value={kind}
            onValueChange={(value) => update({ kind: value, page: 1 })}
            options={KIND_OPTIONS.map((option) => ({
              value: option.value,
              label:
                option.labelKey === "all"
                  ? t(AppLocales.Admin.Credits.Filters.AllKinds)
                  : option.labelKey === "spend"
                    ? t(AppLocales.Admin.Credits.Filters.Spend)
                    : t(AppLocales.Admin.Credits.Filters.Grant),
            }))}
          />
        </div>
        <div className="w-full sm:w-48">
          <Dropdown
            size={DropdownSizes.MD}
            value={source}
            onValueChange={(value) => update({ source: value, page: 1 })}
            options={[
              {
                value: "",
                label: t(AppLocales.Admin.Credits.Filters.AllSources),
              },
              ...sourceOptions.map((value) => ({
                value,
                label: sourceLabel(value),
              })),
            ]}
          />
        </div>
      </div>

      {error ? (
        <AdminState
          icon={iconsLib.warning}
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : !isLoading && records.length === 0 ? (
        <AdminState
          icon={iconsLib.sparkles}
          title={t(AppLocales.Admin.Common.State.EmptyTitle)}
          message={t(AppLocales.Admin.Common.State.EmptyDesc)}
        />
      ) : (
        <>
          <AdminTable
            records={records}
            columns={columns}
            getRowKey={(record) => record.id}
          />
          <AdminPagination
            pagination={pagination}
            onPageChange={(value) => update({ page: value })}
          />
        </>
      )}
    </div>
  );
};

export default AdminCreditsPage;
