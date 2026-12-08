import React, { useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts";
import AppRoutes from "../AppRoutes";
import { Button, ButtonTypes, ButtonVariants } from "../design";
import { PageLayout } from "../design/pages";
import { AppLocales, t } from "../locales";
import { AuthController, DialogAuthSteps } from "../modules/auth";

export const PublicRoute: React.FC = () => {
  const { isAuthenticated, currentUser, signout } = useAuth();
  const navigate = useNavigate();
  const [isSwitching, setIsSwitching] = useState(false);
  const isAdmin = currentUser?.iam?.is_admin ?? false;

  if (isAuthenticated && isAdmin) {
    return <Navigate to={AppRoutes.client.protected.admin.HOME} replace />;
  }

  if (isAuthenticated) {
    const accountLabel =
      currentUser?.email || currentUser?.name || currentUser?.username || "";

    const handleSwitchAccount = async () => {
      if (isSwitching) return;
      setIsSwitching(true);
      try {
        await AuthController.signOut();
      } catch {
        // Proceed with local session clear even if server token already expired.
      } finally {
        signout();
        navigate(AppRoutes.buildDialogUrl(DialogAuthSteps.INITIAL), {
          replace: true,
        });
      }
    };

    return (
      <PageLayout>
        <div className="w-full max-w-md rounded-2xl border border-glass-border bg-glass-card p-6 text-center shadow-glass-card">
          <h1 className="text-h4 font-display font-semibold text-base-content">
            {t(AppLocales.Auth.SignedInNotice.Title)}
          </h1>
          <p className="mt-2 text-body-m text-base-content/75">
            {t(AppLocales.Auth.SignedInNotice.Description, {
              account: accountLabel,
            })}
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.PRIMARY}
              isLoading={isSwitching}
              onClick={handleSwitchAccount}
              className="w-full"
            >
              {t(AppLocales.Auth.SignedInNotice.SwitchAccount)}
            </Button>
            <Button
              type={ButtonTypes.BUTTON}
              variant={ButtonVariants.SECONDARY}
              onClick={() => navigate(AppRoutes.client.public.ROOT)}
              className="w-full"
            >
              {t(AppLocales.Auth.SignedInNotice.BackHome)}
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <Outlet />
    </PageLayout>
  );
};
