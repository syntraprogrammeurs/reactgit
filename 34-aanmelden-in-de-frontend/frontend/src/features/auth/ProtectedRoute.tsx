import { Navigate, Outlet, useLocation } from "react-router";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import { useAuth } from "./useAuth";

type ProtectedRouteProps = {
  role?: string;
};

// Toont de onderliggende pagina's alleen aan een aangemelde gebruiker,
// en met `role` alleen aan een gebruiker met die rol.
function ProtectedRoute({ role }: ProtectedRouteProps) {
  const auth = useAuth();
  const location = useLocation();

  if (auth.isLoading) {
    return <LoadingState label="Even controleren wie je bent..." />;
  }

  if (auth.user === null) {
    return (
      <Navigate to="/aanmelden" replace state={{ from: location.pathname }} />
    );
  }

  if (role !== undefined && auth.user.role !== role) {
    return <ErrorState message="Je hebt geen toegang tot deze pagina." />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
