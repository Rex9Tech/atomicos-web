// src/modules/admin/operations/pages/AdminAtomContactCreatePage.tsx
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
import type {
  IAdminAtom,
  IAdminAtomContactCreatePayload,
  IAdminContact,
} from "../types";
import { AdminAtomContactForm } from "./AdminAtomContactForm";

export const AdminAtomContactCreatePage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.AtomContacts.CreateModalTitle)} | Admin`,
  );

  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();
  const [atoms, setAtoms] = useState<IAdminAtom[]>([]);
  const [contacts, setContacts] = useState<IAdminContact[]>([]);
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    const loadOptions = async () => {
      const [atomsRes, contactsRes] = await Promise.all([
        OperationsController.getAtoms({
          limit: ADMIN_OPERATIONS_DEFAULTS.CATEGORIES_SELECT_LIMIT,
        }),
        OperationsController.getContacts({
          limit: ADMIN_OPERATIONS_DEFAULTS.CATEGORIES_SELECT_LIMIT,
        }),
      ]);
      if (atomsRes.success) setAtoms(atomsRes.atoms);
      if (contactsRes.success) setContacts(contactsRes.contacts);
    };
    void loadOptions();
  }, []);

  const handleSubmit = async (values: IAdminAtomContactCreatePayload) => {
    setLoading(true, { overlay: false });
    const result = await OperationsController.createAtomContact(values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Created));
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
        title={t(AppLocales.Admin.Operations.AtomContacts.CreateModalTitle)}
        description={t(AppLocales.Admin.Operations.AtomContacts.Description)}
      />
      <AdminAtomContactForm
        mode={ADMIN_ACTIONS.CREATE}
        atoms={atoms}
        contacts={contacts}
        onSubmit={handleSubmit}
        onCancel={() =>
          navigate(AppRoutes.client.protected.admin.ATOM_CONTACTS)
        }
      />
    </div>
  );
};

export default AdminAtomContactCreatePage;
