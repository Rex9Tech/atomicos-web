// src/modules/admin/operations/constants.ts

export const ADMIN_OPERATIONS_FILTERS = {
  PAGE: "page",
  SEARCH: "search",
  STATUS: "status",
  SOURCE: "source",
  DISCARDED: "discarded",
} as const;

export const ADMIN_OPERATIONS_DEFAULTS = {
  CATEGORIES_SELECT_LIMIT: 100,
  SEARCH_DEBOUNCE_MS: 350,
} as const;

export const ATOM_SOURCES = {
  NOTE: "note",
  MEETING: "meeting",
  ASSET: "asset",
  URL: "url",
  SHARE: "share",
} as const;

export const ATOM_STATUSES = {
  DRAFT: "draft",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
} as const;

export const ATOM_RECORDING_STATUSES = {
  IDLE: "idle",
  RECORDING: "recording",
  PAUSED: "paused",
  PROCESSING: "processing",
  COMPLETED: "completed",
} as const;

export const RECORDING_STATUSES = {
  RECORDING: "recording",
  PAUSED: "paused",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
} as const;

export const ADMIN_ATOM_COLUMNS = {
  TITLE: "title",
  OWNER: "owner",
  SOURCE: "source",
  STATUS: "status",
  DURATION: "duration_secs",
  OUTPUTS: "outputs",
  CREATED_AT: "created_at",
  DISCARDED_AT: "discarded_at",
  ACTIONS: "actions",
} as const;

export const ADMIN_ATOM_SORT_KEYS = {
  TITLE: ADMIN_ATOM_COLUMNS.TITLE,
  SOURCE: ADMIN_ATOM_COLUMNS.SOURCE,
  STATUS: ADMIN_ATOM_COLUMNS.STATUS,
  DURATION: ADMIN_ATOM_COLUMNS.DURATION,
  CREATED_AT: ADMIN_ATOM_COLUMNS.CREATED_AT,
  DISCARDED_AT: ADMIN_ATOM_COLUMNS.DISCARDED_AT,
} as const;

export const ADMIN_RECORDING_COLUMNS = {
  TITLE: "title",
  OWNER: "owner",
  STATUS: "status",
  DURATION: "duration_secs",
  TRANSCRIPT: "transcript",
  CREATED_AT: "created_at",
  DISCARDED_AT: "discarded_at",
  ACTIONS: "actions",
} as const;

export const ADMIN_RECORDING_SORT_KEYS = {
  TITLE: ADMIN_RECORDING_COLUMNS.TITLE,
  STATUS: ADMIN_RECORDING_COLUMNS.STATUS,
  DURATION: ADMIN_RECORDING_COLUMNS.DURATION,
  CREATED_AT: ADMIN_RECORDING_COLUMNS.CREATED_AT,
  DISCARDED_AT: ADMIN_RECORDING_COLUMNS.DISCARDED_AT,
} as const;

export const ADMIN_CATEGORY_COLUMNS = {
  NAME: "name",
  SLUG: "slug",
  OWNER: "owner",
  ATOMS_COUNT: "atoms_count",
  POSITION: "position",
  CREATED_AT: "created_at",
  DISCARDED_AT: "discarded_at",
  ACTIONS: "actions",
} as const;

export const ADMIN_CATEGORY_SORT_KEYS = {
  NAME: ADMIN_CATEGORY_COLUMNS.NAME,
  POSITION: ADMIN_CATEGORY_COLUMNS.POSITION,
  CREATED_AT: ADMIN_CATEGORY_COLUMNS.CREATED_AT,
  DISCARDED_AT: ADMIN_CATEGORY_COLUMNS.DISCARDED_AT,
} as const;
