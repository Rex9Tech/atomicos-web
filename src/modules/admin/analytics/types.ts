// src/modules/admin/analytics/types.ts
import { TAnalyticsPeriod, TAnalyticsGrain } from "../constants";

export interface IAnalyticsKpis {
  total_users: number;
  new_users: number;
  users_delta_pct: number;

  total_revenue: number;
  period_revenue: number;
  revenue_delta_pct: number;

  period_purchases: number;
  purchases_delta_pct: number;

  active_subscriptions: number;

  total_messages: number;
  user_messages: number;
  ai_messages: number;
  messages_delta_pct: number;

  unresolved_errors: number;
  period_errors: number;
  period_feedbacks: number;

  coupons_used?: number;
  coupons_delta_pct?: number;
  period_discounts?: number;
  discounts_delta_pct?: number;

  total_atoms?: number;
  period_atoms?: number;
  atoms_delta_pct?: number;
  completed_atoms?: number;
  failed_atoms?: number;
  processing_atoms?: number;
  shared_atoms?: number;

  total_recordings?: number;
  period_recordings?: number;
  recordings_delta_pct?: number;
  total_recording_minutes?: number;
  total_transcript_chunks?: number;
  total_categories?: number;

  period_ai_runs?: number;
  ai_runs_delta_pct?: number;
  period_ai_cost?: number;
  failed_ai_runs?: number;
  period_credits_spent?: number;
  period_credits_granted?: number;
}

export interface IAnalyticsTimeSeriesPoint {
  date: string;
  key: string;
  revenue: number;
  discounts?: number;
  purchases: number;
  new_users: number;
  user_messages: number;
  ai_messages: number;
  atoms?: number;
  recordings?: number;
  ai_runs?: number;
  ai_cost?: number;
}

export interface IAnalyticsBreakdowns {
  subscriptions_by_interval: Record<string, number>;
  feedback_ratings: Record<string, number>;
  errors_by_platform: Record<string, number>;
  coupons_by_type?: Record<string, number>;
  atoms_by_source?: Record<string, number>;
  atoms_by_status?: Record<string, number>;
  recordings_by_status?: Record<string, number>;
  ai_runs_by_feature?: Record<string, number>;
  credits_by_kind?: Record<string, number>;
}

export interface IAnalyticsOverview {
  period: TAnalyticsPeriod | string;
  start_date: string;
  end_date: string;
  grain: TAnalyticsGrain;
  kpis: IAnalyticsKpis;
  time_series: IAnalyticsTimeSeriesPoint[];
  breakdowns: IAnalyticsBreakdowns;
}

export interface IAnalyticsParams {
  period?: TAnalyticsPeriod | string;
  start_date?: string;
  end_date?: string;
}
