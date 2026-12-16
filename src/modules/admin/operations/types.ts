// src/modules/admin/operations/types.ts
import type { IAsset } from "../../../models";

export interface IAdminBaseListParams {
  page?: number;
  limit?: number;
  search?: string;
  sort_by?: string;
  sort_order?: string;
}

export interface IAdminAtom {
  id: string;
  title: string;
  source: string;
  status: string;
  recording_status: string;
  duration_secs: number | null;
  participants_count: number | null;
  share_token: string | null;
  shared_at: string | null;
  shared: boolean;
  meeting_started_at: string | null;
  meeting_ended_at: string | null;
  category_id: string | null;
  category_name: string | null;
  user_id: string;
  user_email: string | null;
  user_name: string | null;
  room_id: string | null;
  recording_id: string | null;
  assets_count: number;
  transcript_chunks_count: number;
  summary_blocks_count: number;
  reminders_count: number;
  discarded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAdminAtomMeetingContact {
  id: string;
  contact_id: string;
  display_name: string | null;
  email: string | null;
  source: string;
  rsvp_status: string | null;
  speaker_label: string | null;
  linked: boolean;
  has_voice_profile: boolean;
}

export interface IAdminAtomDetail extends IAdminAtom {
  note: string | null;
  summary_blocks: Record<string, unknown>[];
  transcript_segments: Record<string, unknown>[];
  keywords: string[];
  entities: Record<string, unknown>[];
  metadata: Record<string, unknown>;
  assets: IAsset[];
  atom_contacts?: IAdminAtomMeetingContact[];
}

export interface IAdminRecordingTranscript {
  id: string;
  sequence_index: number;
  started_at_secs: number | null;
  ended_at_secs: number | null;
  char_count: number | null;
  text: string;
  created_at: string;
}

export interface IAdminRecording {
  id: string;
  title: string | null;
  status: string;
  duration_secs: number | null;
  started_at: string | null;
  ended_at: string | null;
  atom_id: string | null;
  atom_title: string | null;
  user_id: string;
  user_email: string | null;
  user_name: string | null;
  transcript_chunks_count: number;
  transcript_chars_count: number;
  metadata: Record<string, unknown>;
  discarded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAdminRecordingDetail extends IAdminRecording {
  transcripts: IAdminRecordingTranscript[];
}

export interface IAdminCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  position: number | null;
  user_id: string | null;
  user_email: string | null;
  user_name: string | null;
  atoms_count: number;
  discarded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAdminAtomPayload {
  title: string;
  source?: string;
  status?: string;
  recording_status?: string;
  category_id?: string | null;
  note?: string;
  keywords?: string[];
  revoke_share?: boolean;
}

export interface IAdminRecordingPayload {
  title: string;
  status?: string;
}

export interface IAdminCategoryPayload {
  name: string;
  slug?: string;
  description?: string;
  position?: number;
}

export interface IAdminAtomListParams extends IAdminBaseListParams {
  source?: string;
  status?: string;
  user_id?: string;
  category_id?: string;
  discarded?: string;
}

export interface IAdminRecordingListParams extends IAdminBaseListParams {
  status?: string;
  user_id?: string;
  atom_id?: string;
  discarded?: string;
}

export interface IAdminCategoryListParams extends IAdminBaseListParams {
  user_id?: string;
  discarded?: string;
}

export interface IAdminContactMeetingEntry {
  id: string;
  atom_id: string;
  atom_title: string | null;
  atom_source: string | null;
  meeting_started_at: string | null;
  source: string;
  rsvp_status: string | null;
  speaker_label: string | null;
  created_at: string;
}

export interface IAdminContact {
  id: string;
  email: string | null;
  display_name: string | null;
  resolved_display_name: string;
  user_id: string;
  user_email: string | null;
  user_name: string | null;
  linked_user_id: string | null;
  linked_user_email: string | null;
  linked_user_name: string | null;
  linked: boolean;
  has_voice_profile?: boolean;
  atoms_count: number;
  last_met_at: string | null;
  metadata?: Record<string, unknown>;
  voice_sample?: string | null;
  voice_sample_source?: "linked_user" | "contact" | null;
  atom_contacts?: IAdminContactMeetingEntry[];
  discarded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAdminContactPayload {
  user_id?: string;
  email?: string | null;
  display_name?: string;
  linked_user_id?: string | null;
}

export interface IAdminContactListParams extends IAdminBaseListParams {
  user_id?: string;
  linked?: string;
  discarded?: string;
}

export interface IAdminAtomContact {
  id: string;
  atom_id: string;
  atom_title: string | null;
  atom_source?: string | null;
  atom_status?: string | null;
  meeting_started_at?: string | null;
  contact_id: string;
  contact_email: string | null;
  contact_display_name: string | null;
  contact_linked?: boolean;
  contact_linked_user_email?: string | null;
  user_id: string | null;
  user_email: string | null;
  source: string;
  rsvp_status: string | null;
  speaker_label: string | null;
  has_voice_profile?: boolean;
  voice_sample?: string | null;
  voice_sample_source?: "linked_user" | "contact" | null;
  discarded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAdminAtomContactCreatePayload {
  atom_id: string;
  contact_id: string;
  source?: string;
  rsvp_status?: string | null;
  speaker_label?: string | null;
}

export interface IAdminAtomContactUpdatePayload {
  source?: string;
  rsvp_status?: string | null;
  speaker_label?: string | null;
}

export interface IAdminAtomContactListParams extends IAdminBaseListParams {
  atom_id?: string;
  contact_id?: string;
  source?: string;
  rsvp_status?: string;
  discarded?: string;
}
