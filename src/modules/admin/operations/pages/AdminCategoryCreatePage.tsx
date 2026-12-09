// src/modules/admin/operations/pages/AdminCategoryCreatePage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useDocumentTitle } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AlertDialog, PageHeader } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import OperationsController from "../operations.controller";
import type { IAdminCategoryPayload } from "../types";
import { AdminCategoryForm } from "./AdminCategoryForm";

export const AdminCategoryCreatePage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.Categories.CreateModalTitle)} | Admin`,
  );

  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();
  const [alertMessage, setAlertMessage] = useState("");

  const handleSubmit = async (values: IAdminCategoryPayload) => {
    setLoading(true, { overlay: false });
    const result = await OperationsController.createCategory(values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Created));
      navigate(AppRoutes.client.protected.admin.CATEGORIES);
    } else {
      setAlertMessage(
        result.error || t(AppLocales.Admin.Operations.Errors.SaveCategory),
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
        title={t(AppLocales.Admin.Operations.Categories.CreateModalTitle)}
        description={t(AppLocales.Admin.Operations.Categories.Description)}
      />
      <AdminCategoryForm
        mode={ADMIN_ACTIONS.CREATE}
        onSubmit={handleSubmit}
        onCancel={() => navigate(AppRoutes.client.protected.admin.CATEGORIES)}
      />
    </div>
  );
};

export default AdminCategoryCreatePage;
