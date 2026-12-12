// src/modules/admin/operations/pages/AdminContactEditPage.tsx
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
import type { IAdminContact, IAdminContactPayload } from "../types";
import { AdminContactForm } from "./AdminContactForm";

export const AdminContactEditPage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.Contacts.EditModalTitle)} | Admin`,
  );

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();

  const [contact, setContact] = useState<IAdminContact | null>(null);
  const [error, setError] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    const loadData = async () => {
      setLoading(true);
      const result = await OperationsController.getContact(id);
      setLoading(false);

      if (result.success && result.contact) {
        setContact(result.contact);
      } else {
        setError(
          result.error || t(AppLocales.Admin.Operations.Errors.LoadContacts),
        );
      }
    };
    void loadData();
  }, [id, setLoading]);

  const handleSubmit = async (values: IAdminContactPayload) => {
    if (!id) return;
    setLoading(true, { overlay: false });
    const result = await OperationsController.updateContact(id, values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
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
        title={t(AppLocales.Admin.Operations.Contacts.EditModalTitle)}
        description={
          contact?.email ||
          contact?.resolved_display_name ||
          t(AppLocales.Admin.Operations.Contacts.Description)
        }
      />
      {error && !contact ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : contact ? (
        <AdminContactForm
          mode={ADMIN_ACTIONS.EDIT}
          contact={contact}
          onSubmit={handleSubmit}
          onCancel={() => navigate(AppRoutes.client.protected.admin.CONTACTS)}
        />
      ) : null}
    </div>
  );
};

export default AdminContactEditPage;
