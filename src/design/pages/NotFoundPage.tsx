import React from "react";
import AppRoutes from "../../AppRoutes";
import { TextLink } from "../";
import { useAuth } from "../../contexts";
import { AppLocales } from "../../locales";

export const NotFoundPage: React.FC = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const isAdmin = isAuthenticated && (currentUser?.iam?.is_admin ?? false);

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h1 className="text-h2 font-display font-semibold text-base-content">
        404 Not Found
      </h1>
      <TextLink
        to={
          isAdmin
            ? AppRoutes.client.protected.admin.HOME
            : AppRoutes.client.public.ROOT
        }
        label={AppLocales.Common.GoBack}
      />
    </div>
  );
};

export default NotFoundPage;
