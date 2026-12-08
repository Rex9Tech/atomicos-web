// src/modules/shared_atom/controllers/useSharedAtomController.ts

import { useEffect, useState } from "react";
import { useLoading } from "../../../contexts";
import { sharedAtomService } from "../sharedAtom.service";
import type { ISharedAtom } from "../types";

export const useSharedAtomController = (token: string | undefined) => {
  const { isLoading, setLoading } = useLoading();
  const [atom, setAtom] = useState<ISharedAtom | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      if (!token) {
        if (active) {
          setAtom(null);
          setHasLoaded(true);
        }
        return;
      }

      setLoading(true);
      if (active) setHasLoaded(false);

      try {
        const record = await sharedAtomService.getByToken(token);
        if (active) setAtom(record);
      } catch {
        if (active) setAtom(null);
      } finally {
        setLoading(false);
        if (active) setHasLoaded(true);
      }
    };

    void load();

    return () => {
      active = false;
      setLoading(false);
    };
  }, [token, setLoading]);

  return {
    atom,
    isLoading: isLoading || !hasLoaded,
  };
};
