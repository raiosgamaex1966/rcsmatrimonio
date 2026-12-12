import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import RecuperarSenha from "./pages/RecuperarSenha";
import AuthError from "./pages/AuthError";
import Vendas from "./pages/Vendas";
import { ToastContainer } from "react-toastify";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { WeddingProvider } from "@/contexts/WeddingContext";
import { ProtectedRoute, GuestOnlyRoute } from "@/components/ProtectedRoute";
import { Button } from "@/components/ui/button";

function Layout({ children }: { children: React.ReactNode }) {
  const { session, signOut, user } = useAuth();
  const location = useLocation();
  const isFullAppPage =
    location.pathname === "/" ||
    location.pathname === "/vendas" ||
    location.pathname === "/login" ||
    location.pathname === "/cadastro" ||
    location.pathname === "/recuperar-senha" ||
    location.pathname === "/auth-error";

  if (isFullAppPage) return <>{children}</>;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 supports-[backdrop-filter]:bg-background/60 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-lg font-semibold">
            RCS Matrimônio
          </Link>
          <div className="flex items-center gap-2">
            {!session && (
              <>
                <Link to="/login" className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Entrar
                </Link>
                <Link to="/cadastro" className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Cadastrar
                </Link>
              </>
            )}
            {session && (
              <>
                <span className="text-sm text-muted-foreground hidden sm:inline mr-2">
                  {user?.email}
                </span>
                <Button variant="outline" size="sm" onClick={signOut}>
                  Sair
                </Button>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-12">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WeddingProvider>
          <ToastContainer
            position="bottom-right"
            autoClose={3500}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            limit={4}
          />
          <Layout>
            <Routes>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/login"
                element={
                  <GuestOnlyRoute>
                    <Login />
                  </GuestOnlyRoute>
                }
              />
              <Route
                path="/cadastro"
                element={
                  <GuestOnlyRoute>
                    <Cadastro />
                  </GuestOnlyRoute>
                }
              />
              <Route
                path="/recuperar-senha"
                element={
                  <GuestOnlyRoute>
                    <RecuperarSenha />
                  </GuestOnlyRoute>
                }
              />
              <Route path="/vendas" element={<Vendas />} />
              <Route path="/auth-error" element={<AuthError />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </WeddingProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}