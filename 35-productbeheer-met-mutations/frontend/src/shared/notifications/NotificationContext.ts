import { createContext } from "react";

export type NotificationKind = "success" | "error";

export type Notification = {
  id: number;
  kind: NotificationKind;
  message: string;
};

export type NotificationContextValue = {
  notifications: Notification[];
  notify: (kind: NotificationKind, message: string) => void;
  dismiss: (id: number) => void;
};

export const NotificationContext =
  createContext<NotificationContextValue | null>(null);
