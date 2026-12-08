// src/modules/shared_atom/types.ts

export interface ISharedAtomSummaryBlock {
  type?: string;
  text?: string;
}

export interface ISharedAtomReminder {
  id?: string;
  title?: string;
  kind?: string;
  date?: string;
  time?: string;
  due_at?: string;
  completed?: boolean;
}

export interface ISharedAtom {
  title: string;
  source: string;
  duration_secs?: number | null;
  meeting_started_at?: string | null;
  created_at: string;
  shared_at?: string | null;
  summary_blocks: ISharedAtomSummaryBlock[];
  keywords: string[];
  reminders: ISharedAtomReminder[];
}
