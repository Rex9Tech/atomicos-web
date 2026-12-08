import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts";
import AppRoutes from "../AppRoutes";
import { PageLayout } from "../design/pages";
import { DialogAuthSteps } from "../modules/auth";
import { AtomService } from "../services";
import { StorageKeys } from "../constants";

export const ProtectedRoute: React.FC = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const location = useLocation();
  const adminHome = AppRoutes.client.protected.admin.HOME.replace(/\/+$/, "");
  const isAdminPath =
    location.pathname === adminHome ||
    location.pathname.startsWith(`${adminHome}/`);
  const isAdmin = currentUser?.iam?.is_admin ?? false;

  if (!isAuthenticated) {
    if (isAdminPath) {
      const targetUrl = `${location.pathname}${location.search}`;
      AtomService.set(StorageKeys.CONTINUE_URL, targetUrl);
      return (
        <Navigate
          to={AppRoutes.buildDialogUrl(DialogAuthSteps.INITIAL)}
          replace
        />
      );
    }

    return <Navigate to={AppRoutes.client.public.ROOT} replace />;
  }

  return (
    <PageLayout isAdmin={isAdminPath && isAdmin}>
      <Outlet />
    </PageLayout>
  );
};

export default ProtectedRoute;
