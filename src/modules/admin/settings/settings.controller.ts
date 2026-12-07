// src/modules/admin/settings/settings.controller.ts

import {
  getApiError,
  parseRecord,
} from "../../../services/api.service";
import SettingsService from "./settings.service";
import type {
  IAdminSetting,
  IAdminSettingFilters,
  IAdminSettingIntegrationStatus,
} from "./types";

class SettingsController {
  async getSettings(filters: IAdminSettingFilters = {}) {
    const response = await SettingsService.getSettings(filters);
    const meta = response.data?.meta as
      | {
          categories?: string[];
          integrations?: IAdminSettingIntegrationStatus[];
        }
      | undefined;

    if (response.data?.status?.success) {
      const rawList = Array.isArray(response.data?.data)
        ? response.data.data
        : [];
      return {
        success: true as const,
        settings: rawList.map((record) => parseRecord<IAdminSetting>(record)),
        categories: meta?.categories ?? [],
        integrations: meta?.integrations ?? [],
      };
    }

    return {
      success: false as const,
      settings: [] as IAdminSetting[],
      categories: [] as string[],
      integrations: [] as IAdminSettingIntegrationStatus[],
      error: getApiError(response, "Failed to load runtime settings"),
    };
  }

  async getSetting(id: string) {
    const response = await SettingsService.getSetting(id);
    const raw = response.data?.data;
    const setting = raw ? parseRecord<IAdminSetting>(raw) : null;
    return response.data?.status?.success && setting
      ? { success: true as const, setting }
      : {
          success: false as const,
          setting: null,
          error: getApiError(response, "Failed to load setting"),
        };
  }

  async updateSetting(id: string, value: string) {
    const response = await SettingsService.updateSetting(id, { value });
    const raw = response.data?.data;
    const setting = raw ? parseRecord<IAdminSetting>(raw) : null;
    return response.data?.status?.success && setting
      ? { success: true as const, setting }
      : {
          success: false as const,
          setting: null,
          error: getApiError(response, "Failed to update setting"),
        };
  }

  async resetSetting(id: string) {
    const response = await SettingsService.resetSetting(id);
    const raw = response.data?.data;
    const setting = raw ? parseRecord<IAdminSetting>(raw) : null;
    return response.data?.status?.success && setting
      ? { success: true as const, setting }
      : {
          success: false as const,
          setting: null,
          error: getApiError(response, "Failed to reset setting"),
        };
  }
}

export default new SettingsController();
