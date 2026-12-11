// src/modules/admin/operations/pages/AdminContactCreatePage.tsx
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
import type { IAdminContactPayload } from "../types";
import { AdminContactForm } from "./AdminContactForm";

export const AdminContactCreatePage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.Contacts.CreateModalTitle)} | Admin`,
  );

  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();
  const [alertMessage, setAlertMessage] = useState("");

  const handleSubmit = async (values: IAdminContactPayload) => {
    setLoading(true, { overlay: false });
    const result = await OperationsController.createContact(values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Created));
      navigate(AppRoutes.client.protected.admin.CONTACTS);
    } else {
      setAlertMessage(
        result.error || t(AppLocales.Admin.Operations.Errors.SaveContact),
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
        title={t(AppLocales.Admin.Operations.Contacts.CreateModalTitle)}
        description={t(AppLocales.Admin.Operations.Contacts.Description)}
      />
      <AdminContactForm
        mode={ADMIN_ACTIONS.CREATE}
        onSubmit={handleSubmit}
        onCancel={() => navigate(AppRoutes.client.protected.admin.CONTACTS)}
      />
    </div>
  );
};

export default AdminContactCreatePage;
