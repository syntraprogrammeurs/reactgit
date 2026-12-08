import { useContext } from "react";
import { NotificationContext } from "./NotificationContext";
import type { NotificationContextValue } from "./NotificationContext";

export function useNotifications(): NotificationContextValue {
  const value = useContext(NotificationContext);

  if (value === null) {
    throw new Error(
      "useNotifications moet binnen een NotificationProvider gebruikt worden.",
    );
  }

  return value;
}
