// src/modules/admin/operations/pages/AdminAtomCreatePage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useDocumentTitle } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AlertDialog, PageHeader } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import { ADMIN_OPERATIONS_DEFAULTS } from "../constants";
import OperationsController from "../operations.controller";
import type { IAdminAtomPayload, IAdminCategory } from "../types";
import { AdminAtomForm } from "./AdminAtomForm";

export const AdminAtomCreatePage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.Atoms.Form.CreateTitle)} | Admin`,
  );

  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();
  const [categories, setCategories] = useState<IAdminCategory[]>([]);
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    const loadCategories = async () => {
      const result = await OperationsController.getCategories({
        limit: ADMIN_OPERATIONS_DEFAULTS.CATEGORIES_SELECT_LIMIT,
      });
      if (result.success) {
        setCategories(result.categories);
      }
    };
    void loadCategories();
  }, []);

  const handleSubmit = async (values: IAdminAtomPayload) => {
    setLoading(true, { overlay: false });
    const result = await OperationsController.createAtom(values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Created));
      navigate(AppRoutes.client.protected.admin.ATOMS);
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
        title={t(AppLocales.Admin.Operations.Atoms.Form.CreateTitle)}
        description={t(AppLocales.Admin.Operations.Atoms.Description)}
      />
      <AdminAtomForm
        mode={ADMIN_ACTIONS.CREATE}
        categories={categories}
        onSubmit={handleSubmit}
        onCancel={() => navigate(AppRoutes.client.protected.admin.ATOMS)}
      />
    </div>
  );
};

export default AdminAtomCreatePage;
