// src/modules/admin/operations/operations.service.ts
import AppRoutes from "../../../AppRoutes";
import type {
  IApiEnvelope,
  IApiResponse,
  IJsonApiResource,
} from "../../../models";
import { api } from "../../../services";
import type {
  IAdminAtomContact,
  IAdminAtomContactCreatePayload,
  IAdminAtomContactListParams,
  IAdminAtomContactUpdatePayload,
  IAdminAtomDetail,
  IAdminAtomListParams,
  IAdminAtomPayload,
  IAdminCategory,
  IAdminCategoryListParams,
  IAdminCategoryPayload,
  IAdminContact,
  IAdminContactListParams,
  IAdminContactPayload,
  IAdminRecordingDetail,
  IAdminRecordingListParams,
  IAdminRecordingPayload,
} from "./types";

const OperationsService = {
  // Atoms
  async getAtoms(
    params?: IAdminAtomListParams,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomDetail>[]>>> {
    return api.get<IJsonApiResource<IAdminAtomDetail>[]>(
      AppRoutes.server.protected.admin.ATOMS,
      params as Record<string, unknown>,
    );
  },

  async getAtom(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomDetail>>>> {
    return api.get<IJsonApiResource<IAdminAtomDetail>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.ATOM_DETAIL, id),
    );
  },

  async createAtom(
    payload: IAdminAtomPayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomDetail>>>> {
    return api.post<IJsonApiResource<IAdminAtomDetail>>(
      AppRoutes.server.protected.admin.ATOMS,
      { atom: payload },
    );
  },

  async updateAtom(
    id: string,
    payload: IAdminAtomPayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomDetail>>>> {
    return api.put<IJsonApiResource<IAdminAtomDetail>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.ATOM_DETAIL, id),
      { atom: payload },
    );
  },

  async discardAtom(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomDetail>>>> {
    return api.post<IJsonApiResource<IAdminAtomDetail>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.ATOM_DISCARD, id),
    );
  },

  async undiscardAtom(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomDetail>>>> {
    return api.post<IJsonApiResource<IAdminAtomDetail>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.ATOM_UNDISCARD, id),
    );
  },

  async deleteAtom(id: string): Promise<IApiResponse<IApiEnvelope<null>>> {
    return api.delete<null>(
      AppRoutes.withId(AppRoutes.server.protected.admin.ATOM_DETAIL, id),
    );
  },

  // Recordings
  async getRecordings(
    params?: IAdminRecordingListParams,
  ): Promise<
    IApiResponse<IApiEnvelope<IJsonApiResource<IAdminRecordingDetail>[]>>
  > {
    return api.get<IJsonApiResource<IAdminRecordingDetail>[]>(
      AppRoutes.server.protected.admin.RECORDINGS,
      params as Record<string, unknown>,
    );
  },

  async getRecording(
    id: string,
  ): Promise<
    IApiResponse<IApiEnvelope<IJsonApiResource<IAdminRecordingDetail>>>
  > {
    return api.get<IJsonApiResource<IAdminRecordingDetail>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.RECORDING_DETAIL, id),
    );
  },

  async updateRecording(
    id: string,
    payload: IAdminRecordingPayload,
  ): Promise<
    IApiResponse<IApiEnvelope<IJsonApiResource<IAdminRecordingDetail>>>
  > {
    return api.put<IJsonApiResource<IAdminRecordingDetail>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.RECORDING_DETAIL, id),
      { recording: payload },
    );
  },

  async reprocessRecording(
    id: string,
  ): Promise<
    IApiResponse<IApiEnvelope<IJsonApiResource<IAdminRecordingDetail>>>
  > {
    return api.post<IJsonApiResource<IAdminRecordingDetail>>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.RECORDING_REPROCESS,
        id,
      ),
    );
  },

  async discardRecording(
    id: string,
  ): Promise<
    IApiResponse<IApiEnvelope<IJsonApiResource<IAdminRecordingDetail>>>
  > {
    return api.post<IJsonApiResource<IAdminRecordingDetail>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.RECORDING_DISCARD, id),
    );
  },

  async undiscardRecording(
    id: string,
  ): Promise<
    IApiResponse<IApiEnvelope<IJsonApiResource<IAdminRecordingDetail>>>
  > {
    return api.post<IJsonApiResource<IAdminRecordingDetail>>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.RECORDING_UNDISCARD,
        id,
      ),
    );
  },

  async deleteRecording(id: string): Promise<IApiResponse<IApiEnvelope<null>>> {
    return api.delete<null>(
      AppRoutes.withId(AppRoutes.server.protected.admin.RECORDING_DETAIL, id),
    );
  },

  // Categories (Neurons)
  async getCategories(
    params?: IAdminCategoryListParams,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminCategory>[]>>> {
    return api.get<IJsonApiResource<IAdminCategory>[]>(
      AppRoutes.server.protected.admin.CATEGORIES,
      params as Record<string, unknown>,
    );
  },

  async getCategory(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminCategory>>>> {
    return api.get<IJsonApiResource<IAdminCategory>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CATEGORY_DETAIL, id),
    );
  },

  async createCategory(
    payload: IAdminCategoryPayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminCategory>>>> {
    return api.post<IJsonApiResource<IAdminCategory>>(
      AppRoutes.server.protected.admin.CATEGORIES,
      { category: payload },
    );
  },

  async updateCategory(
    id: string,
    payload: IAdminCategoryPayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminCategory>>>> {
    return api.put<IJsonApiResource<IAdminCategory>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CATEGORY_DETAIL, id),
      { category: payload },
    );
  },

  async discardCategory(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminCategory>>>> {
    return api.post<IJsonApiResource<IAdminCategory>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CATEGORY_DISCARD, id),
    );
  },

  async undiscardCategory(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminCategory>>>> {
    return api.post<IJsonApiResource<IAdminCategory>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CATEGORY_UNDISCARD, id),
    );
  },

  async deleteCategory(id: string): Promise<IApiResponse<IApiEnvelope<null>>> {
    return api.delete<null>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CATEGORY_DETAIL, id),
    );
  },

  // Contacts
  async getContacts(
    params?: IAdminContactListParams,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminContact>[]>>> {
    return api.get<IJsonApiResource<IAdminContact>[]>(
      AppRoutes.server.protected.admin.CONTACTS,
      params as Record<string, unknown>,
    );
  },

  async getContact(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminContact>>>> {
    return api.get<IJsonApiResource<IAdminContact>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CONTACT_DETAIL, id),
    );
  },

  async createContact(
    payload: IAdminContactPayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminContact>>>> {
    return api.post<IJsonApiResource<IAdminContact>>(
      AppRoutes.server.protected.admin.CONTACTS,
      { contact: payload },
    );
  },

  async updateContact(
    id: string,
    payload: IAdminContactPayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminContact>>>> {
    return api.put<IJsonApiResource<IAdminContact>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CONTACT_DETAIL, id),
      { contact: payload },
    );
  },

  async discardContact(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminContact>>>> {
    return api.post<IJsonApiResource<IAdminContact>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CONTACT_DISCARD, id),
    );
  },

  async undiscardContact(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminContact>>>> {
    return api.post<IJsonApiResource<IAdminContact>>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CONTACT_UNDISCARD, id),
    );
  },

  async deleteContact(id: string): Promise<IApiResponse<IApiEnvelope<null>>> {
    return api.delete<null>(
      AppRoutes.withId(AppRoutes.server.protected.admin.CONTACT_DETAIL, id),
    );
  },

  // Atom Contacts
  async getAtomContacts(
    params?: IAdminAtomContactListParams,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomContact>[]>>> {
    return api.get<IJsonApiResource<IAdminAtomContact>[]>(
      AppRoutes.server.protected.admin.ATOM_CONTACTS,
      params as Record<string, unknown>,
    );
  },

  async getAtomContact(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomContact>>>> {
    return api.get<IJsonApiResource<IAdminAtomContact>>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.ATOM_CONTACT_DETAIL,
        id,
      ),
    );
  },

  async createAtomContact(
    payload: IAdminAtomContactCreatePayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomContact>>>> {
    return api.post<IJsonApiResource<IAdminAtomContact>>(
      AppRoutes.server.protected.admin.ATOM_CONTACTS,
      { atom_contact: payload },
    );
  },

  async updateAtomContact(
    id: string,
    payload: IAdminAtomContactUpdatePayload,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomContact>>>> {
    return api.put<IJsonApiResource<IAdminAtomContact>>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.ATOM_CONTACT_DETAIL,
        id,
      ),
      { atom_contact: payload },
    );
  },

  async discardAtomContact(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomContact>>>> {
    return api.post<IJsonApiResource<IAdminAtomContact>>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.ATOM_CONTACT_DISCARD,
        id,
      ),
    );
  },

  async undiscardAtomContact(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<IJsonApiResource<IAdminAtomContact>>>> {
    return api.post<IJsonApiResource<IAdminAtomContact>>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.ATOM_CONTACT_UNDISCARD,
        id,
      ),
    );
  },

  async deleteAtomContact(
    id: string,
  ): Promise<IApiResponse<IApiEnvelope<null>>> {
    return api.delete<null>(
      AppRoutes.withId(
        AppRoutes.server.protected.admin.ATOM_CONTACT_DETAIL,
        id,
      ),
    );
  },
};

export default OperationsService;
