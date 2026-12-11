// src/modules/admin/operations/operations.controller.ts
import { AppLocales, t } from "../../../locales";
import type { IApiPagination, IJsonApiResource } from "../../../models";
import {
  getApiError,
  parsePagyList,
  parseRecord,
} from "../../../services/api.service";
import OperationsService from "./operations.service";
import type {
  IAdminAtom,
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
  IAdminRecording,
  IAdminRecordingDetail,
  IAdminRecordingListParams,
  IAdminRecordingPayload,
} from "./types";

class OperationsController {
  // Atoms
  async getAtoms(params?: IAdminAtomListParams): Promise<{
    success: boolean;
    atoms: IAdminAtom[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await OperationsService.getAtoms(params);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminAtom>(response);
      return { success: true, atoms: records, pagination };
    }

    return {
      success: false,
      atoms: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadAtoms),
      ),
    };
  }

  async getAtom(id: string): Promise<{
    success: boolean;
    atom?: IAdminAtomDetail;
    error?: string;
  }> {
    const response = await OperationsService.getAtom(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atom: parseRecord<IAdminAtomDetail>(
          data as IJsonApiResource<IAdminAtomDetail> | IAdminAtomDetail,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadAtom),
      ),
    };
  }

  async createAtom(payload: IAdminAtomPayload): Promise<{
    success: boolean;
    atom?: IAdminAtomDetail;
    error?: string;
  }> {
    const response = await OperationsService.createAtom(payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atom: parseRecord<IAdminAtomDetail>(
          data as IJsonApiResource<IAdminAtomDetail> | IAdminAtomDetail,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveAtom),
      ),
    };
  }

  async updateAtom(
    id: string,
    payload: IAdminAtomPayload,
  ): Promise<{
    success: boolean;
    atom?: IAdminAtomDetail;
    error?: string;
  }> {
    const response = await OperationsService.updateAtom(id, payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atom: parseRecord<IAdminAtomDetail>(
          data as IJsonApiResource<IAdminAtomDetail> | IAdminAtomDetail,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveAtom),
      ),
    };
  }

  async discardAtom(
    id: string,
  ): Promise<{ success: boolean; atom?: IAdminAtom; error?: string }> {
    const response = await OperationsService.discardAtom(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atom: parseRecord<IAdminAtom>(
          data as IJsonApiResource<IAdminAtom> | IAdminAtom,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DiscardAtom),
      ),
    };
  }

  async undiscardAtom(
    id: string,
  ): Promise<{ success: boolean; atom?: IAdminAtom; error?: string }> {
    const response = await OperationsService.undiscardAtom(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atom: parseRecord<IAdminAtom>(
          data as IJsonApiResource<IAdminAtom> | IAdminAtom,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.RestoreAtom),
      ),
    };
  }

  async deleteAtom(id: string): Promise<{ success: boolean; error?: string }> {
    const response = await OperationsService.deleteAtom(id);
    const { status } = response.data || {};

    if (status?.success) {
      return { success: true };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DeleteAtom),
      ),
    };
  }

  // Recordings
  async getRecordings(params?: IAdminRecordingListParams): Promise<{
    success: boolean;
    recordings: IAdminRecording[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await OperationsService.getRecordings(params);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminRecording>(response);
      return { success: true, recordings: records, pagination };
    }

    return {
      success: false,
      recordings: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadRecordings),
      ),
    };
  }

  async getRecording(id: string): Promise<{
    success: boolean;
    recording?: IAdminRecordingDetail;
    error?: string;
  }> {
    const response = await OperationsService.getRecording(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        recording: parseRecord<IAdminRecordingDetail>(
          data as
            | IJsonApiResource<IAdminRecordingDetail>
            | IAdminRecordingDetail,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadRecording),
      ),
    };
  }

  async updateRecording(
    id: string,
    payload: IAdminRecordingPayload,
  ): Promise<{
    success: boolean;
    recording?: IAdminRecordingDetail;
    error?: string;
  }> {
    const response = await OperationsService.updateRecording(id, payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        recording: parseRecord<IAdminRecordingDetail>(
          data as
            | IJsonApiResource<IAdminRecordingDetail>
            | IAdminRecordingDetail,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveRecording),
      ),
    };
  }

  async reprocessRecording(id: string): Promise<{
    success: boolean;
    recording?: IAdminRecordingDetail;
    error?: string;
  }> {
    const response = await OperationsService.reprocessRecording(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        recording: parseRecord<IAdminRecordingDetail>(
          data as
            | IJsonApiResource<IAdminRecordingDetail>
            | IAdminRecordingDetail,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.ReprocessRecording),
      ),
    };
  }

  async discardRecording(id: string): Promise<{
    success: boolean;
    recording?: IAdminRecording;
    error?: string;
  }> {
    const response = await OperationsService.discardRecording(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        recording: parseRecord<IAdminRecording>(
          data as IJsonApiResource<IAdminRecording> | IAdminRecording,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DiscardRecording),
      ),
    };
  }

  async undiscardRecording(id: string): Promise<{
    success: boolean;
    recording?: IAdminRecording;
    error?: string;
  }> {
    const response = await OperationsService.undiscardRecording(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        recording: parseRecord<IAdminRecording>(
          data as IJsonApiResource<IAdminRecording> | IAdminRecording,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.RestoreRecording),
      ),
    };
  }

  async deleteRecording(
    id: string,
  ): Promise<{ success: boolean; error?: string }> {
    const response = await OperationsService.deleteRecording(id);
    const { status } = response.data || {};

    if (status?.success) {
      return { success: true };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DeleteRecording),
      ),
    };
  }

  // Categories (Neurons)
  async getCategories(params?: IAdminCategoryListParams): Promise<{
    success: boolean;
    categories: IAdminCategory[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await OperationsService.getCategories(params);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminCategory>(response);
      return { success: true, categories: records, pagination };
    }

    return {
      success: false,
      categories: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadCategories),
      ),
    };
  }

  async getCategory(id: string): Promise<{
    success: boolean;
    category?: IAdminCategory;
    error?: string;
  }> {
    const response = await OperationsService.getCategory(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        category: parseRecord<IAdminCategory>(
          data as IJsonApiResource<IAdminCategory> | IAdminCategory,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadCategories),
      ),
    };
  }

  async createCategory(
    payload: IAdminCategoryPayload,
  ): Promise<{ success: boolean; category?: IAdminCategory; error?: string }> {
    const response = await OperationsService.createCategory(payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        category: parseRecord<IAdminCategory>(
          data as IJsonApiResource<IAdminCategory> | IAdminCategory,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveCategory),
      ),
    };
  }

  async updateCategory(
    id: string,
    payload: IAdminCategoryPayload,
  ): Promise<{ success: boolean; category?: IAdminCategory; error?: string }> {
    const response = await OperationsService.updateCategory(id, payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        category: parseRecord<IAdminCategory>(
          data as IJsonApiResource<IAdminCategory> | IAdminCategory,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveCategory),
      ),
    };
  }

  async discardCategory(
    id: string,
  ): Promise<{ success: boolean; category?: IAdminCategory; error?: string }> {
    const response = await OperationsService.discardCategory(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        category: parseRecord<IAdminCategory>(
          data as IJsonApiResource<IAdminCategory> | IAdminCategory,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DiscardCategory),
      ),
    };
  }

  async undiscardCategory(
    id: string,
  ): Promise<{ success: boolean; category?: IAdminCategory; error?: string }> {
    const response = await OperationsService.undiscardCategory(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        category: parseRecord<IAdminCategory>(
          data as IJsonApiResource<IAdminCategory> | IAdminCategory,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.RestoreCategory),
      ),
    };
  }

  async deleteCategory(
    id: string,
  ): Promise<{ success: boolean; error?: string }> {
    const response = await OperationsService.deleteCategory(id);
    const { status } = response.data || {};

    if (status?.success) {
      return { success: true };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DeleteCategory),
      ),
    };
  }

  // Contacts
  async getContacts(params?: IAdminContactListParams): Promise<{
    success: boolean;
    contacts: IAdminContact[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await OperationsService.getContacts(params);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminContact>(response);
      return { success: true, contacts: records, pagination };
    }

    return {
      success: false,
      contacts: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadContacts),
      ),
    };
  }

  async getContact(id: string): Promise<{
    success: boolean;
    contact?: IAdminContact;
    error?: string;
  }> {
    const response = await OperationsService.getContact(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        contact: parseRecord<IAdminContact>(
          data as IJsonApiResource<IAdminContact> | IAdminContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadContacts),
      ),
    };
  }

  async createContact(
    payload: IAdminContactPayload,
  ): Promise<{ success: boolean; contact?: IAdminContact; error?: string }> {
    const response = await OperationsService.createContact(payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        contact: parseRecord<IAdminContact>(
          data as IJsonApiResource<IAdminContact> | IAdminContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveContact),
      ),
    };
  }

  async updateContact(
    id: string,
    payload: IAdminContactPayload,
  ): Promise<{ success: boolean; contact?: IAdminContact; error?: string }> {
    const response = await OperationsService.updateContact(id, payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        contact: parseRecord<IAdminContact>(
          data as IJsonApiResource<IAdminContact> | IAdminContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveContact),
      ),
    };
  }

  async discardContact(
    id: string,
  ): Promise<{ success: boolean; contact?: IAdminContact; error?: string }> {
    const response = await OperationsService.discardContact(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        contact: parseRecord<IAdminContact>(
          data as IJsonApiResource<IAdminContact> | IAdminContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DiscardContact),
      ),
    };
  }

  async undiscardContact(
    id: string,
  ): Promise<{ success: boolean; contact?: IAdminContact; error?: string }> {
    const response = await OperationsService.undiscardContact(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        contact: parseRecord<IAdminContact>(
          data as IJsonApiResource<IAdminContact> | IAdminContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.RestoreContact),
      ),
    };
  }

  async deleteContact(
    id: string,
  ): Promise<{ success: boolean; error?: string }> {
    const response = await OperationsService.deleteContact(id);
    const { status } = response.data || {};

    if (status?.success) {
      return { success: true };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DeleteContact),
      ),
    };
  }

  // Atom Contacts
  async getAtomContacts(params?: IAdminAtomContactListParams): Promise<{
    success: boolean;
    atomContacts: IAdminAtomContact[];
    pagination: IApiPagination | null;
    error?: string;
  }> {
    const response = await OperationsService.getAtomContacts(params);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const { records, pagination } = parsePagyList<IAdminAtomContact>(response);
      return { success: true, atomContacts: records, pagination };
    }

    return {
      success: false,
      atomContacts: [],
      pagination: null,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadAtomContacts),
      ),
    };
  }

  async getAtomContact(id: string): Promise<{
    success: boolean;
    atomContact?: IAdminAtomContact;
    error?: string;
  }> {
    const response = await OperationsService.getAtomContact(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atomContact: parseRecord<IAdminAtomContact>(
          data as IJsonApiResource<IAdminAtomContact> | IAdminAtomContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.LoadAtomContacts),
      ),
    };
  }

  async createAtomContact(payload: IAdminAtomContactCreatePayload): Promise<{
    success: boolean;
    atomContact?: IAdminAtomContact;
    error?: string;
  }> {
    const response = await OperationsService.createAtomContact(payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atomContact: parseRecord<IAdminAtomContact>(
          data as IJsonApiResource<IAdminAtomContact> | IAdminAtomContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveAtomContact),
      ),
    };
  }

  async updateAtomContact(
    id: string,
    payload: IAdminAtomContactUpdatePayload,
  ): Promise<{
    success: boolean;
    atomContact?: IAdminAtomContact;
    error?: string;
  }> {
    const response = await OperationsService.updateAtomContact(id, payload);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atomContact: parseRecord<IAdminAtomContact>(
          data as IJsonApiResource<IAdminAtomContact> | IAdminAtomContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.SaveAtomContact),
      ),
    };
  }

  async discardAtomContact(id: string): Promise<{
    success: boolean;
    atomContact?: IAdminAtomContact;
    error?: string;
  }> {
    const response = await OperationsService.discardAtomContact(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atomContact: parseRecord<IAdminAtomContact>(
          data as IJsonApiResource<IAdminAtomContact> | IAdminAtomContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DiscardAtomContact),
      ),
    };
  }

  async undiscardAtomContact(id: string): Promise<{
    success: boolean;
    atomContact?: IAdminAtomContact;
    error?: string;
  }> {
    const response = await OperationsService.undiscardAtomContact(id);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      return {
        success: true,
        atomContact: parseRecord<IAdminAtomContact>(
          data as IJsonApiResource<IAdminAtomContact> | IAdminAtomContact,
        ),
      };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.RestoreAtomContact),
      ),
    };
  }

  async deleteAtomContact(
    id: string,
  ): Promise<{ success: boolean; error?: string }> {
    const response = await OperationsService.deleteAtomContact(id);
    const { status } = response.data || {};

    if (status?.success) {
      return { success: true };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Admin.Operations.Errors.DeleteAtomContact),
      ),
    };
  }
}

export default new OperationsController();
