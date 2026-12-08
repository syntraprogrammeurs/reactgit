import { useEffect } from "react";
import type { Notification } from "./NotificationContext";
import { useNotifications } from "./useNotifications";

const VISIBLE_MS = 4000;

type NotificationItemProps = {
  notification: Notification;
  onDismiss: (id: number) => void;
};

function NotificationItem({ notification, onDismiss }: NotificationItemProps) {
  // De melding verdwijnt vanzelf. De cleanup stopt de timer als ze eerder weggeklikt wordt.
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(notification.id), VISIBLE_MS);

    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  return (
    <div
      role={notification.kind === "error" ? "alert" : "status"}
      className={
        notification.kind === "error"
          ? "flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 shadow-md"
          : "flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 shadow-md"
      }
    >
      <span className="flex-1">{notification.message}</span>
      <button
        type="button"
        onClick={() => onDismiss(notification.id)}
        aria-label="Melding sluiten"
        className="font-bold"
      >
        ×
      </button>
    </div>
  );
}

function NotificationList() {
  const { notifications, dismiss } = useNotifications();

  return (
    <div className="fixed right-4 bottom-4 z-50 flex w-80 flex-col gap-2">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onDismiss={dismiss}
        />
      ))}
    </div>
  );
}

export default NotificationList;
