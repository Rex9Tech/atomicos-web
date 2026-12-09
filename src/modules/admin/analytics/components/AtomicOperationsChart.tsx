// src/modules/admin/analytics/components/AtomicOperationsChart.tsx
import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppLocales, t } from "../../../../locales";
import { ANALYTICS_GRAINS, type TAnalyticsGrain } from "../../constants";
import {
  ANALYTICS_COLORS,
  ATOMIC_OPERATIONS_SERIES_KEYS,
} from "../constants";
import { formatUtcToLocalLabel } from "../helpers/analyticsDate.helper";
import { IAnalyticsTimeSeriesPoint } from "../types";

interface IAtomicOperationsChartProps {
  data: IAnalyticsTimeSeriesPoint[];
  grain?: TAnalyticsGrain;
}

export const AtomicOperationsChart: React.FC<IAtomicOperationsChartProps> = ({
  data,
  grain = ANALYTICS_GRAINS.DAILY,
}) => {
  return (
    <div className="rounded-md border border-base-300 bg-base-100 p-4 shadow-sm md:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-body-m font-semibold text-base-content">
            {t(AppLocales.Admin.Analytics.AtomicOs.OperationsChartTitle)}
          </h3>
          <p className="text-caption text-base-content opacity-60">
            {t(AppLocales.Admin.Analytics.AtomicOs.OperationsChartSubtitle)}
          </p>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="currentColor"
              className="text-base-300"
            />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickFormatter={(val: string) => formatUtcToLocalLabel(val, grain)}
              tick={{ fill: "currentColor", fontSize: 12, opacity: 0.6 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "currentColor", fontSize: 12, opacity: 0.6 }}
              allowDecimals={false}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (!active || !payload || !payload.length) return null;
                const item = payload[0].payload as IAnalyticsTimeSeriesPoint;
                const formattedLabel = formatUtcToLocalLabel(
                  String(label),
                  grain,
                );
                return (
                  <div className="rounded-md border border-base-300 bg-base-100 p-3 shadow-xl">
                    <p className="text-caption font-semibold text-base-content opacity-80">
                      {formattedLabel}
                    </p>
                    <p className="mt-1 text-body-s font-semibold text-primary">
                      {t(AppLocales.Admin.Analytics.AtomicOs.AtomsSeries)}:{" "}
                      {item.atoms ?? 0}
                    </p>
                    <p className="text-body-s font-semibold text-accent">
                      {t(AppLocales.Admin.Analytics.AtomicOs.RecordingsSeries)}:{" "}
                      {item.recordings ?? 0}
                    </p>
                    <p className="text-body-s font-semibold text-info">
                      {t(AppLocales.Admin.Analytics.AtomicOs.AiRunsSeries)}:{" "}
                      {item.ai_runs ?? 0}
                    </p>
                    <p className="text-caption text-base-content opacity-70">
                      {t(AppLocales.Admin.Analytics.AtomicOs.AiCostLabel)}: $
                      {(item.ai_cost ?? 0).toFixed(4)}
                    </p>
                  </div>
                );
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
              iconType="circle"
            />
            <Bar
              dataKey={ATOMIC_OPERATIONS_SERIES_KEYS.ATOMS}
              name={t(AppLocales.Admin.Analytics.AtomicOs.AtomsSeries)}
              fill={ANALYTICS_COLORS.PRIMARY}
              radius={[4, 4, 0, 0]}
              barSize={12}
            />
            <Bar
              dataKey={ATOMIC_OPERATIONS_SERIES_KEYS.RECORDINGS}
              name={t(AppLocales.Admin.Analytics.AtomicOs.RecordingsSeries)}
              fill={ANALYTICS_COLORS.ACCENT}
              radius={[4, 4, 0, 0]}
              barSize={12}
            />
            <Bar
              dataKey={ATOMIC_OPERATIONS_SERIES_KEYS.AI_RUNS}
              name={t(AppLocales.Admin.Analytics.AtomicOs.AiRunsSeries)}
              fill={ANALYTICS_COLORS.PURPLE}
              radius={[4, 4, 0, 0]}
              barSize={12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
