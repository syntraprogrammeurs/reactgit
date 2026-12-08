import { useCallback, useRef, useState } from "react";
import type { ReactNode } from "react";
import { NotificationContext } from "./NotificationContext";
import type {
  Notification,
  NotificationContextValue,
  NotificationKind,
} from "./NotificationContext";

type NotificationProviderProps = {
  children: ReactNode;
};

function NotificationProvider({ children }: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  // Een teller die geen render mag veroorzaken: daarvoor dient useRef.
  const nextId = useRef(1);

  // useCallback bewaart dezelfde functie tussen twee renders. Zonder zou elke
  // melding haar timer opnieuw starten telkens er een nieuwe melding bijkomt.
  const dismiss = useCallback((id: number) => {
    setNotifications((current) => current.filter((item) => item.id !== id));
  }, []);

  function notify(kind: NotificationKind, message: string) {
    const id = nextId.current;
    nextId.current += 1;
    setNotifications((current) => [...current, { id, kind, message }]);
  }

  const value: NotificationContextValue = { notifications, notify, dismiss };

  return <NotificationContext value={value}>{children}</NotificationContext>;
}

export default NotificationProvider;
