import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts";
import AppRoutes from "../AppRoutes";
import { PageLayout } from "../design/pages";

export const PublicRoute: React.FC = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const isAdmin = currentUser?.iam?.is_admin ?? false;

  return isAuthenticated ? (
    <Navigate
      to={
        isAdmin
          ? AppRoutes.client.protected.admin.HOME
          : AppRoutes.client.public.ROOT
      }
      replace
    />
  ) : (
    <PageLayout>
      <Outlet />
    </PageLayout>
  );
};
