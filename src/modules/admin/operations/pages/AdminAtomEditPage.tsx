// src/modules/admin/operations/pages/AdminAtomEditPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useDocumentTitle } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AdminState, AlertDialog, PageHeader } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import { ADMIN_OPERATIONS_DEFAULTS } from "../constants";
import OperationsController from "../operations.controller";
import type {
  IAdminAtomDetail,
  IAdminAtomPayload,
  IAdminCategory,
} from "../types";
import { AdminAtomForm } from "./AdminAtomForm";

export const AdminAtomEditPage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.Atoms.Form.EditTitle)} | Admin`,
  );

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();

  const [atom, setAtom] = useState<IAdminAtomDetail | null>(null);
  const [categories, setCategories] = useState<IAdminCategory[]>([]);
  const [error, setError] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    const loadData = async () => {
      setLoading(true);
      const [atomRes, categoriesRes] = await Promise.all([
        OperationsController.getAtom(id),
        OperationsController.getCategories({
          limit: ADMIN_OPERATIONS_DEFAULTS.CATEGORIES_SELECT_LIMIT,
        }),
      ]);
      setLoading(false);

      if (atomRes.success && atomRes.atom) {
        setAtom(atomRes.atom);
      } else {
        setError(
          atomRes.error || t(AppLocales.Admin.Operations.Errors.LoadAtom),
        );
      }

      if (categoriesRes.success) {
        setCategories(categoriesRes.categories);
      }
    };
    void loadData();
  }, [id, setLoading]);

  const detailPath = id
    ? AppRoutes.withId(AppRoutes.client.protected.admin.ATOM_DETAIL, id)
    : AppRoutes.client.protected.admin.ATOMS;

  const handleSubmit = async (values: IAdminAtomPayload) => {
    if (!id) return;
    setLoading(true, { overlay: false });
    const result = await OperationsController.updateAtom(id, values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      navigate(detailPath);
    } else {
      setAlertMessage(
        result.error || t(AppLocales.Admin.Operations.Errors.SaveAtom),
      );
    }
  };

  return (
    <div className="space-y-6">
      <AlertDialog
        isOpen={Boolean(alertMessage)}
        message={alertMessage}
        onClose={() => setAlertMessage("")}
      />
      <PageHeader
        title={t(AppLocales.Admin.Operations.Atoms.Form.EditTitle)}
        description={atom?.title || t(AppLocales.Admin.Operations.Atoms.Description)}
      />
      {error && !atom ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : atom ? (
        <AdminAtomForm
          mode={ADMIN_ACTIONS.EDIT}
          atom={atom}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => navigate(detailPath)}
        />
      ) : null}
    </div>
  );
};

export default AdminAtomEditPage;
