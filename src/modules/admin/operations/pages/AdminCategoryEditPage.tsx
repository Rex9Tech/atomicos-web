// src/modules/admin/operations/pages/AdminCategoryEditPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useDocumentTitle } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AdminState, AlertDialog, PageHeader } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import OperationsController from "../operations.controller";
import type { IAdminCategory, IAdminCategoryPayload } from "../types";
import { AdminCategoryForm } from "./AdminCategoryForm";

export const AdminCategoryEditPage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.Categories.EditModalTitle)} | Admin`,
  );

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();

  const [category, setCategory] = useState<IAdminCategory | null>(null);
  const [error, setError] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    const loadData = async () => {
      setLoading(true);
      const result = await OperationsController.getCategory(id);
      setLoading(false);

      if (result.success && result.category) {
        setCategory(result.category);
      } else {
        setError(
          result.error ||
            t(AppLocales.Admin.Operations.Errors.LoadCategories),
        );
      }
    };
    void loadData();
  }, [id, setLoading]);

  const handleSubmit = async (values: IAdminCategoryPayload) => {
    if (!id) return;
    setLoading(true, { overlay: false });
    const result = await OperationsController.updateCategory(id, values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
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
        title={t(AppLocales.Admin.Operations.Categories.EditModalTitle)}
        description={
          category?.name || t(AppLocales.Admin.Operations.Categories.Description)
        }
      />
      {error && !category ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : category ? (
        <AdminCategoryForm
          mode={ADMIN_ACTIONS.EDIT}
          category={category}
          onSubmit={handleSubmit}
          onCancel={() => navigate(AppRoutes.client.protected.admin.CATEGORIES)}
        />
      ) : null}
    </div>
  );
};

export default AdminCategoryEditPage;
