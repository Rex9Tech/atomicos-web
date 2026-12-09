/**
 * AtomicOS Design System - Toast Notification
 * Opaque, theme-aware toast synced to [data-theme="night"] / [data-theme="day"].
 */

import React, { useEffect } from "react";
import { iconsLib } from "../../../assets";
import { cn } from "../../helpers";
import { ToastTypes, type TToastTypes } from "../../constants";

export { ToastTypes };
export type { TToastTypes };

export interface IToastProps {
  message: string;
  type?: TToastTypes;
  duration?: number;
  onClose: () => void;
  icon?: React.ReactNode;
  title?: string;
}

export const Toast: React.FC<IToastProps> = ({
  message,
  type = ToastTypes.SUCCESS,
  duration = 5000,
  onClose,
  icon,
  title,
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const borderClasses: Record<TToastTypes, string> = {
    success: "border-success/35",
    info: "border-primary/35",
    warning: "border-warning/35",
    error: "border-error/35",
  };

  const iconBadgeClasses: Record<TToastTypes, string> = {
    success: "bg-success/15 text-success",
    info: "bg-primary/15 text-primary",
    warning: "bg-warning/15 text-warning",
    error: "bg-error/15 text-error",
  };

  const titleClasses: Record<TToastTypes, string> = {
    success: "text-success",
    info: "text-primary",
    warning: "text-warning",
    error: "text-error",
  };

  const defaultIcons: Record<TToastTypes, React.ReactNode> = {
    success: <iconsLib.check className="h-5 w-5 shrink-0" />,
    info: <iconsLib.info className="h-5 w-5 shrink-0" />,
    warning: <iconsLib.warning className="h-5 w-5 shrink-0" />,
    error: <iconsLib.error className="h-5 w-5 shrink-0" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-5 inset-x-3 mx-auto max-w-md z-9999 pointer-events-none animate-fade-in font-primary"
    >
      <div
        className={cn(
          "pointer-events-auto flex items-start gap-3 w-full rounded-2xl border bg-base-100 px-4 py-3.5 text-base-content shadow-2xl",
          borderClasses[type],
        )}
      >
        <div
          className={cn(
            "h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
            iconBadgeClasses[type],
          )}
        >
          {icon || defaultIcons[type]}
        </div>
        <div className="flex-1 min-w-0 self-center">
          {title && (
            <p className={cn("text-body-s font-bold leading-snug", titleClasses[type])}>
              {title}
            </p>
          )}
          <p className="text-body-s font-medium text-base-content leading-snug wrap-break-word">
            {message}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0 text-base-content/60 hover:text-base-content hover:bg-base-300/70 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          aria-label="Close alert"
        >
          <iconsLib.close className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
