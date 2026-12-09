// src/modules/admin/operations/pages/AdminRecordingEditPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppRoutes from "../../../../AppRoutes";
import { useLoading } from "../../../../contexts/LoadingContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useDocumentTitle } from "../../../../hooks";
import { AppLocales, t } from "../../../../locales";
import { AdminState, AlertDialog, PageHeader } from "../../components";
import OperationsController from "../operations.controller";
import type { IAdminRecordingDetail, IAdminRecordingPayload } from "../types";
import { AdminRecordingForm } from "./AdminRecordingForm";

export const AdminRecordingEditPage: React.FC = () => {
  useDocumentTitle(
    `${t(AppLocales.Admin.Operations.Recordings.Form.EditTitle)} | Admin`,
  );

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { setLoading } = useLoading();

  const [recording, setRecording] = useState<IAdminRecordingDetail | null>(
    null,
  );
  const [error, setError] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    const loadData = async () => {
      setLoading(true);
      const result = await OperationsController.getRecording(id);
      setLoading(false);

      if (result.success && result.recording) {
        setRecording(result.recording);
      } else {
        setError(
          result.error || t(AppLocales.Admin.Operations.Errors.LoadRecording),
        );
      }
    };
    void loadData();
  }, [id, setLoading]);

  const detailPath = id
    ? AppRoutes.withId(AppRoutes.client.protected.admin.RECORDING_DETAIL, id)
    : AppRoutes.client.protected.admin.RECORDINGS;

  const handleSubmit = async (values: IAdminRecordingPayload) => {
    if (!id) return;
    setLoading(true, { overlay: false });
    const result = await OperationsController.updateRecording(id, values);
    setLoading(false, { overlay: false });

    if (result.success) {
      toast.success(t(AppLocales.Admin.Operations.Feedback.Updated));
      navigate(detailPath);
    } else {
      setAlertMessage(
        result.error || t(AppLocales.Admin.Operations.Errors.SaveRecording),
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
        title={t(AppLocales.Admin.Operations.Recordings.Form.EditTitle)}
        description={
          recording?.title ||
          recording?.atom_title ||
          t(AppLocales.Admin.Operations.Recordings.Description)
        }
      />
      {error && !recording ? (
        <AdminState
          title={t(AppLocales.Admin.Common.State.ErrorTitle)}
          message={error}
        />
      ) : recording ? (
        <AdminRecordingForm
          recording={recording}
          onSubmit={handleSubmit}
          onCancel={() => navigate(detailPath)}
        />
      ) : null}
    </div>
  );
};

export default AdminRecordingEditPage;
