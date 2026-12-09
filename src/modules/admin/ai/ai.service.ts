import AppRoutes from "../../../AppRoutes";
import {
  IApiEnvelope,
  IApiResponse,
  IJsonApiResource,
} from "../../../models";
import { api } from "../../../services";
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

type AdminAiProfileResponse = IAdminAiProfile | { profile: IAdminAiProfile };
type AdminAiPriceResponse = IAdminAiPrice | { price: IAdminAiPrice };
type AdminAiRunResponse = IAdminAiRun | { run: IAdminAiRun };
type AdminAiPriceSyncResponse = { synced_count?: number };

class AiService {
  async getProfiles(
    params?: IAdminAiProfileListParams,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAiProfile>[]>>> {
    return api.get<IJsonApiResource<IAdminAiProfile>[]>(
      AppRoutes.server.protected.admin.AI_PROFILES,
      params as Record<string, unknown>,
    );
  }

  async getProfile(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiProfileResponse>>> {
    return api.get<AdminAiProfileResponse>(
      AppRoutes.withId(AppRoutes.server.protected.admin.AI_PROFILE_DETAIL, id),
    );
  }

  async createProfile(
    values: IAdminAiProfileFormValues,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiProfileResponse>>> {
    return api.post<AdminAiProfileResponse>(
      AppRoutes.server.protected.admin.AI_PROFILES,
      { profile: values },
    );
  }

  async updateProfile(
    id: string,
    values: IAdminAiProfileFormValues,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiProfileResponse>>> {
    return api.put<AdminAiProfileResponse>(
      AppRoutes.withId(AppRoutes.server.protected.admin.AI_PROFILE_DETAIL, id),
      { profile: values },
    );
  }

  async getRuns(
    params?: IAdminAiRunListParams,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAiRun>[]>>> {
    return api.get<IJsonApiResource<IAdminAiRun>[]>(
      AppRoutes.server.protected.admin.AI_RUNS,
      params as Record<string, unknown>,
    );
  }

  async getRun(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiRunResponse>>> {
    return api.get<AdminAiRunResponse>(
      AppRoutes.withId(AppRoutes.server.protected.admin.AI_RUN_DETAIL, id),
    );
  }

  async getPrices(
    params?: IAdminAiPriceListParams,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAiPrice>[]>>> {
    return api.get<IJsonApiResource<IAdminAiPrice>[]>(
      AppRoutes.server.protected.admin.AI_PRICES,
      params as Record<string, unknown>,
    );
  }

  async getPrice(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiPriceResponse>>> {
    return api.get<AdminAiPriceResponse>(
      AppRoutes.withId(AppRoutes.server.protected.admin.AI_PRICE_DETAIL, id),
    );
  }

  async createPrice(
    values: IAdminAiPriceFormValues,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiPriceResponse>>> {
    return api.post<AdminAiPriceResponse>(
      AppRoutes.server.protected.admin.AI_PRICES,
      { price: values },
    );
  }

  async updatePrice(
    id: string,
    values: IAdminAiPriceFormValues,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiPriceResponse>>> {
    return api.put<AdminAiPriceResponse>(
      AppRoutes.withId(AppRoutes.server.protected.admin.AI_PRICE_DETAIL, id),
      { price: values },
    );
  }

  async discardPrice(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiPriceResponse>>> {
    return api.post<AdminAiPriceResponse>(
      AppRoutes.withId(AppRoutes.server.protected.admin.AI_PRICE_DISCARD, id),
    );
  }

  async undiscardPrice(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<AdminAiPriceResponse>>> {
    return api.post<AdminAiPriceResponse>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.AI_PRICE_UNDISCARD,
        id,
      ),
    );
  }

  async destroyPrice(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<unknown>>> {
    return api.delete<unknown>(
      AppRoutes.withId(AppRoutes.server.protected.admin.AI_PRICE_DETAIL, id),
    );
  }

  async syncPrices(): Promise<
    IApiResponse<IApiEnvelope<AdminAiPriceSyncResponse>>
  > {
    return api.post<AdminAiPriceSyncResponse>(
      AppRoutes.server.protected.admin.AI_PRICE_SYNC,
    );
  }
}

export default new AiService();
