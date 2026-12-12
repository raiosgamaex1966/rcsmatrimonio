import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import type { AppRole } from "@/contexts/AuthContext";
import { Preloader } from "@/components/Preloader";

interface Props {
  children: ReactNode;
  requireRole?: AppRole | AppRole[];
}

export function ProtectedRoute({ children, requireRole }: Props) {
  const { session, roles, loading, authError } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Preloader text="Carregando..." fullScreen={true} />;
  }
  
  if (authError && location.pathname !== "/auth-error") {
    return <Navigate to="/auth-error" replace />;
  }

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (requireRole) {
    const required = Array.isArray(requireRole) ? requireRole : [requireRole];
    const ok = required.some((r) => roles.includes(r));
    if (!ok) return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export function GuestOnlyRoute({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  if (loading) return <Preloader text="Carregando..." fullScreen={true} />;
  if (session) return <Navigate to="/" replace />;
  return <>{children}</>;
}