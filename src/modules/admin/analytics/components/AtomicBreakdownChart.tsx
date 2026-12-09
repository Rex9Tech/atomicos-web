// src/modules/admin/analytics/components/AtomicBreakdownChart.tsx
import React, { useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { AppLocales, t } from "../../../../locales";
import {
  ANALYTICS_COLORS,
  ATOMIC_BREAKDOWN_TABS,
  type TAtomicBreakdownTab,
} from "../constants";
import { IAnalyticsBreakdowns } from "../types";

interface IAtomicBreakdownChartProps {
  breakdowns: IAnalyticsBreakdowns;
}

const CHART_COLORS = [
  ANALYTICS_COLORS.PRIMARY,
  ANALYTICS_COLORS.ACCENT,
  ANALYTICS_COLORS.SUCCESS,
  ANALYTICS_COLORS.WARNING,
  ANALYTICS_COLORS.PURPLE,
];

const formatLabel = (raw: string): string =>
  raw
    .split(/[_\-\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

export const AtomicBreakdownChart: React.FC<IAtomicBreakdownChartProps> = ({
  breakdowns,
}) => {
  const [activeTab, setActiveTab] = useState<TAtomicBreakdownTab>(
    ATOMIC_BREAKDOWN_TABS.ATOM_SOURCE,
  );

  const sourceMap = breakdowns[activeTab] || {};
  const chartData = Object.entries(sourceMap)
    .filter(([, count]) => count > 0)
    .map(([name, value]) => ({
      name: formatLabel(name),
      value,
    }));

  const hasData = chartData.length > 0;
  const displayData = hasData
    ? chartData
    : [
        {
          name: t(AppLocales.Admin.Analytics.AtomicOs.NoDataLabel),
          value: 1,
        },
      ];

  return (
    <div className="rounded-md border border-base-300 bg-base-100 p-4 shadow-sm md:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-body-m font-semibold text-base-content">
            {t(AppLocales.Admin.Analytics.AtomicOs.BreakdownChartTitle)}
          </h3>
          <p className="text-caption text-base-content opacity-60">
            {t(AppLocales.Admin.Analytics.AtomicOs.BreakdownChartSubtitle)}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab(ATOMIC_BREAKDOWN_TABS.ATOM_SOURCE)}
            className={`cursor-pointer rounded px-2.5 py-1 text-caption font-medium transition-colors ${
              activeTab === ATOMIC_BREAKDOWN_TABS.ATOM_SOURCE
                ? "bg-primary/15 text-primary"
                : "bg-base-200 text-base-content/70 hover:bg-base-300"
            }`}
          >
            {t(AppLocales.Admin.Analytics.AtomicOs.TabBySource)}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab(ATOMIC_BREAKDOWN_TABS.ATOM_STATUS)}
            className={`cursor-pointer rounded px-2.5 py-1 text-caption font-medium transition-colors ${
              activeTab === ATOMIC_BREAKDOWN_TABS.ATOM_STATUS
                ? "bg-primary/15 text-primary"
                : "bg-base-200 text-base-content/70 hover:bg-base-300"
            }`}
          >
            {t(AppLocales.Admin.Analytics.AtomicOs.TabByStatus)}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab(ATOMIC_BREAKDOWN_TABS.AI_FEATURE)}
            className={`cursor-pointer rounded px-2.5 py-1 text-caption font-medium transition-colors ${
              activeTab === ATOMIC_BREAKDOWN_TABS.AI_FEATURE
                ? "bg-primary/15 text-primary"
                : "bg-base-200 text-base-content/70 hover:bg-base-300"
            }`}
          >
            {t(AppLocales.Admin.Analytics.AtomicOs.TabByAiFeature)}
          </button>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={displayData}
              cx="50%"
              cy="48%"
              innerRadius={56}
              outerRadius={88}
              paddingAngle={hasData ? 4 : 0}
              dataKey="value"
            >
              {displayData.map((_, idx) => (
                <Cell
                  key={`atomic-cell-${idx}`}
                  fill={
                    hasData
                      ? CHART_COLORS[idx % CHART_COLORS.length]
                      : "var(--color-base-300)"
                  }
                />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;
                const entry = payload[0];
                return (
                  <div className="rounded-md border border-base-300 bg-base-100 px-3 py-2 shadow-xl">
                    <p className="text-caption font-semibold text-base-content">
                      {String(entry.name)}: {hasData ? String(entry.value) : 0}
                    </p>
                  </div>
                );
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
