import { IApiPagination, IJsonApiResource } from "../../../models";
import { AppLocales, t } from "../../../locales";
import {
  getApiError,
  parsePagyList,
  parseRecord,
} from "../../../services/api.service";
import AiService from "./ai.service";
import {
  IAdminAiPrice,
  IAdminAiPriceFormValues,
  IAdminAiPriceListParams,
  IAdminAiProfile,
  IAdminAiProfileFormValues,
  IAdminAiProfileListParams,
  IAdminAiRun,
  IAdminAiRunListParams,
} from "./types";

class AiController {
  async getProfiles(params?: IAdminAiProfileListParams): Promise<{
    success: boolean;
    profiles: IAdminAiProfile[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await AiService.getProfiles(params);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminAiProfile>(response);
      return { success: true, profiles: records, pagination };
    }

    return {
      success: false,
      profiles: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.LoadProfiles),
      ),
    };
  }

  async getProfile(id: string): Promise<{
    success: boolean;
    profile?: IAdminAiProfile;
    error?: string;
  }> {
    const response = await AiService.getProfile(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const raw =
        typeof data === "object" && data !== null && "profile" in data
          ? (data as { profile: IAdminAiProfile }).profile
          : data;
      return {
        success: true,
        profile: parseRecord<IAdminAiProfile>(
          raw as IJsonApiResource<IAdminAiProfile> | IAdminAiProfile,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.LoadProfile),
      ),
    };
  }

  async createProfile(values: IAdminAiProfileFormValues): Promise<{
    success: boolean;
    profile?: IAdminAiProfile;
    error?: string;
  }> {
    const response = await AiService.createProfile(values);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const raw =
        typeof data === "object" && data !== null && "profile" in data
          ? (data as { profile: IAdminAiProfile }).profile
          : data;
      return {
        success: true,
        profile: parseRecord<IAdminAiProfile>(
          raw as IJsonApiResource<IAdminAiProfile> | IAdminAiProfile,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.CreateProfile),
      ),
    };
  }

  async updateProfile(
    id: string,
    values: IAdminAiProfileFormValues,
  ): Promise<{
    success: boolean;
    profile?: IAdminAiProfile;
    error?: string;
  }> {
    const response = await AiService.updateProfile(id, values);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const raw =
        typeof data === "object" && data !== null && "profile" in data
          ? (data as { profile: IAdminAiProfile }).profile
          : data;
      return {
        success: true,
        profile: parseRecord<IAdminAiProfile>(
          raw as IJsonApiResource<IAdminAiProfile> | IAdminAiProfile,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.UpdateProfile),
      ),
    };
  }

  async getRuns(params?: IAdminAiRunListParams): Promise<{
    success: boolean;
    runs: IAdminAiRun[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await AiService.getRuns(params);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminAiRun>(response);
      return { success: true, runs: records, pagination };
    }

    return {
      success: false,
      runs: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.LoadRuns),
      ),
    };
  }

  async getRun(id: string): Promise<{
    success: boolean;
    run?: IAdminAiRun;
    error?: string;
  }> {
    const response = await AiService.getRun(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const raw =
        typeof data === "object" && data !== null && "run" in data
          ? (data as { run: IAdminAiRun }).run
          : data;
      return {
        success: true,
        run: parseRecord<IAdminAiRun>(
          raw as IJsonApiResource<IAdminAiRun> | IAdminAiRun,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.LoadRun),
      ),
    };
  }

  async getPrices(params?: IAdminAiPriceListParams): Promise<{
    success: boolean;
    prices: IAdminAiPrice[];
    providers: string[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await AiService.getPrices(params);
    const { status, data, meta } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminAiPrice>(response);
      const rawProviders = (meta as { providers?: unknown } | undefined)
        ?.providers;
      const providers = Array.isArray(rawProviders)
        ? rawProviders.map((item) => String(item))
        : [];
      return { success: true, prices: records, providers, pagination };
    }

    return {
      success: false,
      prices: [],
      providers: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.LoadPrices),
      ),
    };
  }

  async getPrice(id: string): Promise<{
    success: boolean;
    price?: IAdminAiPrice;
    error?: string;
  }> {
    const response = await AiService.getPrice(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const raw =
        typeof data === "object" && data !== null && "price" in data
          ? (data as { price: IAdminAiPrice }).price
          : data;
      return {
        success: true,
        price: parseRecord<IAdminAiPrice>(
          raw as IJsonApiResource<IAdminAiPrice> | IAdminAiPrice,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.LoadPrice),
      ),
    };
  }

  async createPrice(values: IAdminAiPriceFormValues): Promise<{
    success: boolean;
    price?: IAdminAiPrice;
    error?: string;
  }> {
    const response = await AiService.createPrice(values);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const raw =
        typeof data === "object" && data !== null && "price" in data
          ? (data as { price: IAdminAiPrice }).price
          : data;
      return {
        success: true,
        price: parseRecord<IAdminAiPrice>(
          raw as IJsonApiResource<IAdminAiPrice> | IAdminAiPrice,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.CreatePrice),
      ),
    };
  }

  async updatePrice(
    id: string,
    values: IAdminAiPriceFormValues,
  ): Promise<{
    success: boolean;
    price?: IAdminAiPrice;
    error?: string;
  }> {
    const response = await AiService.updatePrice(id, values);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const raw =
        typeof data === "object" && data !== null && "price" in data
          ? (data as { price: IAdminAiPrice }).price
          : data;
      return {
        success: true,
        price: parseRecord<IAdminAiPrice>(
          raw as IJsonApiResource<IAdminAiPrice> | IAdminAiPrice,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.UpdatePrice),
      ),
    };
  }

  async discardPrice(id: string): Promise<{
    success: boolean;
    error?: string;
  }> {
    const response = await AiService.discardPrice(id);
    const { status } = response.data || {};
    if (status?.success) {
      return { success: true };
    }
    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.DeletePrice),
      ),
    };
  }

  async undiscardPrice(id: string): Promise<{
    success: boolean;
    error?: string;
  }> {
    const response = await AiService.undiscardPrice(id);
    const { status } = response.data || {};
    if (status?.success) {
      return { success: true };
    }
    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.RestorePrice),
      ),
    };
  }

  async destroyPrice(id: string): Promise<{
    success: boolean;
    error?: string;
  }> {
    const response = await AiService.destroyPrice(id);
    const { status } = response.data || {};
    if (status?.success) {
      return { success: true };
    }
    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.DeletePrice),
      ),
    };
  }

  async syncPrices(): Promise<{
    success: boolean;
    syncedCount: number;
    error?: string;
  }> {
    const response = await AiService.syncPrices();
    const { status, data, meta } = response.data || {};

    if (status?.success) {
      const count =
        (data as { synced_count?: number } | undefined)?.synced_count ??
        (meta as { synced_count?: number } | undefined)?.synced_count ??
        0;
      return { success: true, syncedCount: count };
    }

    return {
      success: false,
      syncedCount: 0,
      error: getApiError(
        response,
        t(AppLocales.Admin.Ai.Errors.SyncPrices),
      ),
    };
  }
}

export default new AiController();
