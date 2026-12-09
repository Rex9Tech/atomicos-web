// src/modules/admin/ai/pages/AdminAiPriceEditPage.tsx

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useDocumentTitle } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AdminState, AlertDialog, PageHeader } from "../../components";
import { ADMIN_ACTIONS } from "../../constants";
import AiController from "../ai.controller";
import type { IAdminAiPrice, IAdminAiPriceFormValues } from "../types";
import { AdminAiPriceForm } from "./AdminAiPriceForm";

export const AdminAiPriceEditPage: React.FC = () => {
  useDocumentTitle(`${t(AppLocales.Admin.Ai.PriceEditTitle)} | Admin`);

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();

  const [price, setPrice] = useState<IAdminAiPrice | null>(null);
  const [error, setError] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    const loadPrice = async () => {
      setLoading(true);
      const result = await AiController.getPrice(id);
      setLoading(false);

      if (result.success && result.price) {
        setPrice(result.price);
      } else {
        setError(result.error || t(AppLocales.Admin.Ai.Errors.LoadPrice));
      }
    };
    void loadPrice();
  }, [id, setLoading]);

  const handleSubmit = async (values: IAdminAiPriceFormValues) => {
    if (!id) return;
    setLoading(true, { overlay: false });
    const result = await AiController.updatePrice(id, values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Ai.Toasts.PriceUpdateSuccess));
      navigate(AppRoutes.client.protected.admin.AI_PRICES);
    } else {
      setAlertMessage(
        result.error || t(AppLocales.Admin.Ai.Errors.UpdatePrice),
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
        title={t(AppLocales.Admin.Ai.PriceEditTitle)}
        description={
          price
            ? `${price.provider.toUpperCase()} / ${price.model}`
            : t(AppLocales.Admin.Ai.PriceEditDescription)
        }
      />
      {error && !price ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : price ? (
        <AdminAiPriceForm
          mode={ADMIN_ACTIONS.EDIT}
          price={price}
          onSubmit={handleSubmit}
          onCancel={() => navigate(AppRoutes.client.protected.admin.AI_PRICES)}
        />
      ) : null}
    </div>
  );
};
