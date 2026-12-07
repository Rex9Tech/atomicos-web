// src/modules/admin/components/AdminLayout.tsx

import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import AppRoutes from "../../../AppRoutes";
import { iconsLib } from "../../../assets";
import { Button } from "../../../design/components/button";
import { ButtonTypes, ButtonVariants } from "../../../design/constants";
import { HeadNavbarBrand } from "../../../design/components/common";
import { AdminSidebarNav } from "./AdminSidebarNav";
import { cn } from "../../../design/helpers";
import { AppLocales, t } from "../../../locales";

interface IAdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<IAdminLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Scope the AtomicOS brand tokens to the admin console (green on forest
  // night surfaces instead of the app's default scarlet theme).
  useEffect(() => {
    const root = document.documentElement;
    const prevTheme = root.getAttribute("data-theme");
    const hadPage = root.hasAttribute("data-page");

    root.setAttribute("data-page", "admin");
    root.setAttribute("data-theme", "night");

    return () => {
      if (!hadPage) {
        root.removeAttribute("data-page");
      }
      if (prevTheme) {
        root.setAttribute("data-theme", prevTheme);
      } else {
        root.removeAttribute("data-theme");
      }
    };
  }, []);

  const settingsLabel = t(AppLocales.Admin.Nav.Items.Settings);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  const sidebar = (
    <aside
      className={cn(
        "fixed bottom-0 left-0 top-0 flex flex-col border-r border-base-300 bg-base-100 transition-[width] duration-200 lg:w-72",
        isSidebarOpen ? "w-72 z-40" : "w-16 z-20",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center border-b border-base-300",
          isSidebarOpen
            ? "px-6 justify-between"
            : "px-3 justify-center lg:px-6 lg:justify-between",
        )}
      >
        <HeadNavbarBrand
          isAdmin
          className={cn(
            "min-w-0 flex-1",
            isSidebarOpen ? "flex" : "hidden lg:flex",
          )}
        />
        <Button
          type={ButtonTypes.BUTTON}
          variant={ButtonVariants.TERTIARY}
          className="h-10 w-10 shrink-0 p-0 lg:hidden"
          onClick={toggleSidebar}
          aria-label={
            isSidebarOpen ? "Close admin navigation" : "Open admin navigation"
          }
        >
          <iconsLib.menu className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        <AdminSidebarNav
          onNavigate={closeSidebar}
          isSidebarOpen={isSidebarOpen}
        />

        <div
          className={cn(
            "border-t border-base-300",
            isSidebarOpen ? "p-3" : "p-2 lg:p-3",
          )}
        >
          <NavLink
            to={AppRoutes.client.protected.admin.SETTINGS}
            onClick={closeSidebar}
            title={settingsLabel}
            aria-label={settingsLabel}
            className={({ isActive }) =>
              cn(
                "group flex items-center rounded-xl font-medium transition-colors",
                isSidebarOpen
                  ? "h-11 w-full gap-3 px-3 text-body-m justify-start"
                  : "h-10 w-10 p-0 mx-auto justify-center lg:h-11 lg:w-full lg:px-3 lg:gap-3 lg:justify-start text-body-m",
                isActive
                  ? "bg-primary text-primary-content shadow-sm"
                  : "text-base-content/80 hover:bg-base-200 hover:text-base-content",
              )
            }
          >
            {({ isActive }) => (
              <>
                <iconsLib.settings
                  className={cn(
                    "h-5 w-5 shrink-0 transition-colors",
                    isActive
                      ? "text-primary-content"
                      : "text-base-content/70 group-hover:text-base-content",
                  )}
                />
                <span className={isSidebarOpen ? "inline truncate" : "hidden lg:inline truncate"}>
                  {settingsLabel}
                </span>
              </>
            )}
          </NavLink>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {sidebar}

      {isSidebarOpen && (
        <Button
          type={ButtonTypes.BUTTON}
          className="fixed bottom-0 left-72 right-0 top-0 z-30 bg-black/40 lg:hidden"
          aria-label="Close admin navigation"
          onClick={closeSidebar}
        />
      )}

      <div className="min-h-screen min-w-0 pl-16 pt-16 lg:pl-72">
        <main className="min-w-0 px-4 pb-10 pt-6 md:px-6">
          <section className="mx-auto w-full max-w-7xl">{children}</section>
        </main>
      </div>
    </>
  );
};
