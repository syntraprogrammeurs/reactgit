import { Outlet } from "react-router";
import Header from "./Header";
import NotificationList from "./notifications/NotificationList";

function Layout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
      <NotificationList />
    </div>
  );
}

export default Layout;
