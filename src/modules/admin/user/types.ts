import { IUser } from "../../../models";
import type { TSortOrder } from "../../../hooks/useSort";

export interface IAdminUser extends IUser {
  id: string;
  confirmed?: boolean;
  discarded_at?: Date | null;
  locked?: boolean;
  avatar_asset_id?: string | null;
  avatar_url?: string;
  has_voice_profile?: boolean;
  voice_sample?: string | null;
}

export interface IAdminUserFormValues {
  username: string;
  name: string;
  email: string;
  role_ids?: string[];
  avatar_asset_id?: string | null;
}

export interface IAdminUserListParams {
  page?: number;
  limit?: number;
  search?: string;
  sort_by?: string;
  sort_order?: TSortOrder;
}
