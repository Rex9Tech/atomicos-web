// src/modules/admin/settings/settings.service.ts

import AppRoutes from "../../../AppRoutes";
import type { IApiEnvelope, IApiResponse, IJsonApiResource } from "../../../models";
import { api } from "../../../services/api.service";
import type {
  IAdminSetting,
  IAdminSettingFilters,
  IUpdateSettingPayload,
} from "./types";

class SettingsService {
  getSettings(
    filters: IAdminSettingFilters = {},
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminSetting>[]>>> {
    return api.get(AppRoutes.server.protected.admin.SETTINGS, {
      params: filters,
    });
  }

  getSetting(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminSetting>>>> {
    return api.get(
      AppRoutes.withId(AppRoutes.server.protected.admin.SETTING_DETAIL, id),
    );
  }

  updateSetting(
    id: string,
    payload: IUpdateSettingPayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminSetting>>>> {
    return api.put(
      AppRoutes.withId(AppRoutes.server.protected.admin.SETTING_DETAIL, id),
      { setting: payload },
    );
  }

  resetSetting(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminSetting>>>> {
    return api.post(
      AppRoutes.withId(AppRoutes.server.protected.admin.SETTING_RESET, id),
    );
  }

  syncSettings(): Promise<
    IApiResponse<IApiEnvelope<IJsonApiResource<IAdminSetting>[]>>
  > {
    return api.post(AppRoutes.server.protected.admin.SETTING_SYNC);
  }
}

export default new SettingsService();
