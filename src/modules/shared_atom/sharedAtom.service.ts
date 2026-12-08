// src/modules/shared_atom/sharedAtom.service.ts

import AppRoutes from "../../AppRoutes";
import { api } from "../../services";
import type { ISharedAtom } from "./types";

interface ISharedAtomEnvelope {
  shared_atom: ISharedAtom;
}

class SharedAtomService {
  async getByToken(token: string): Promise<ISharedAtom | null> {
    const endpoint = AppRoutes.server.public.SHARED_ATOM_DETAIL.replace(
      ":token",
      encodeURIComponent(token),
    );
    const response = await api.get<ISharedAtomEnvelope>(endpoint);
    if (!response.data?.status?.success) {
      return null;
    }
    return response.data.data?.shared_atom ?? null;
  }
}

export const sharedAtomService = new SharedAtomService();
