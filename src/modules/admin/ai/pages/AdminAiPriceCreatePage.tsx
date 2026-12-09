// src/modules/admin/ai/pages/AdminAiPriceCreatePage.tsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useDocumentTitle } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AlertDialog, PageHeader } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import AiController from "../ai.controller";
import type { IAdminAiPriceFormValues } from "../types";
import { AdminAiPriceForm } from "./AdminAiPriceForm";

export const AdminAiPriceCreatePage: React.FC = () => {
  useDocumentTitle(`${t(AppLocales.Admin.Ai.PriceCreateTitle)} | Admin`);

  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();
  const [alertMessage, setAlertMessage] = useState("");

  const handleSubmit = async (values: IAdminAiPriceFormValues) => {
    setLoading(true, { overlay: false });
    const result = await AiController.createPrice(values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Ai.Toasts.PriceCreateSuccess));
      navigate(AppRoutes.client.protected.admin.AI_PRICES);
    } else {
      setAlertMessage(
        result.error || t(AppLocales.Admin.Ai.Errors.CreatePrice),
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
        title={t(AppLocales.Admin.Ai.PriceCreateTitle)}
        description={t(AppLocales.Admin.Ai.PriceCreateDescription)}
      />
      <AdminAiPriceForm
        mode={ADMIN_ACTIONS.CREATE}
        onSubmit={handleSubmit}
        onCancel={() => navigate(AppRoutes.client.protected.admin.AI_PRICES)}
      />
    </div>
  );
};
