// src/modules/admin/operations/pages/AdminAtomContactEditPage.tsx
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
import type {
  IAdminAtomContact,
  IAdminAtomContactUpdatePayload,
} from "../types";
import { AdminAtomContactForm } from "./AdminAtomContactForm";

export const AdminAtomContactEditPage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.AtomContacts.EditModalTitle)} | Admin`,
  );

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();

  const [atomContact, setAtomContact] = useState<IAdminAtomContact | null>(
    null,
  );
  const [error, setError] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    const loadData = async () => {
      setLoading(true);
      const result = await OperationsController.getAtomContact(id);
      setLoading(false);

      if (result.success && result.atomContact) {
        setAtomContact(result.atomContact);
      } else {
        setError(
          result.error ||
            t(AppLocales.Admin.Operations.Errors.LoadAtomContacts),
        );
      }
    };
    void loadData();
  }, [id, setLoading]);

  const handleSubmit = async (values: IAdminAtomContactUpdatePayload) => {
    if (!id) return;
    setLoading(true, { overlay: false });
    const result = await OperationsController.updateAtomContact(id, values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      navigate(AppRoutes.client.protected.admin.ATOM_CONTACTS);
    } else {
      setAlertMessage(
        result.error || t(AppLocales.Admin.Operations.Errors.SaveAtomContact),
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
        title={t(AppLocales.Admin.Operations.AtomContacts.EditModalTitle)}
        description={
          atomContact?.contact_email ||
          t(AppLocales.Admin.Operations.AtomContacts.Description)
        }
      />
      {error && !atomContact ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : atomContact ? (
        <AdminAtomContactForm
          mode={ADMIN_ACTIONS.EDIT}
          atomContact={atomContact}
          onSubmit={handleSubmit}
          onCancel={() =>
            navigate(AppRoutes.client.protected.admin.ATOM_CONTACTS)
          }
        />
      ) : null}
    </div>
  );
};

export default AdminAtomContactEditPage;
