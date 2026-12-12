import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";
import { Eye, EyeSlash, Diamond, Sparkle } from "@phosphor-icons/react";
import { motion } from "motion/react";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };
  const { refresh, isDemoMode, enterDemoMode } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      enterDemoMode();
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.functions.invoke("login", {
      body: { email, password },
    });

    if (error) {
      setLoading(false);
      if (error.message?.includes("401") || error.status === 401) {
        toast.error("E-mail ou senha incorretos.");
      } else {
        toast.error(error.message || "Ocorreu um erro ao tentar entrar.");
      }
      return;
    }

    if (data?.error) {
      setLoading(false);
      toast.error(data.error);
      return;
    }

    if (data?.session) {
      await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });
    }
    await refresh();
    setLoading(false);
    navigate(location.state?.from ?? "/", { replace: true });
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* ── Left: Visual panel ── */}
      <div className="auth-panel-visual relative hidden lg:flex flex-col justify-between p-14 overflow-hidden">
        {/* Grain on panel */}
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: '256px',
          }}
        />
        {/* Large decorative ring */}
        <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -right-20 w-[340px] h-[340px] rounded-full border border-white/10" />

        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <Diamond weight="duotone" size={24} className="text-white" />
          </div>
          <span className="font-display text-white text-xl font-medium tracking-tight">
            RCS Matrimônio
          </span>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-4"
        >
          <p className="font-display text-white/90 text-4xl font-normal leading-[1.2] tracking-tight max-w-sm italic">
            "O maior dia da sua vida merece o melhor planejamento."
          </p>
          <p className="text-white/55 text-sm font-sans">
            Organize cada detalhe com carinho — do orçamento à lua de mel.
          </p>
        </motion.div>
      </div>

      {/* ── Right: Form panel ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-center px-6 py-16 sm:px-16 lg:px-20"
      >
        {/* Mobile brand */}
        <div className="flex items-center gap-2.5 mb-10 lg:hidden">
          <Diamond weight="duotone" size={22} className="text-primary" />
          <span className="font-display text-primary text-lg font-medium">RCS Matrimônio</span>
        </div>

        <div className="max-w-sm w-full mx-auto space-y-8">
          <div className="space-y-1.5">
            <h1 className="font-display text-3xl font-medium text-foreground tracking-tight">
              Acesse sua conta
            </h1>
            <p className="text-muted-foreground text-sm">
              Continue planejando o casamento dos seus sonhos.
            </p>
          </div>

          {isDemoMode && (
            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <Sparkle weight="duotone" size={20} className="text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Modo Demonstrativo
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Banco de dados não conectado. Explore todas as funcionalidades com dados de exemplo salvos localmente no navegador.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={enterDemoMode}
                className="w-full h-10 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition-all shadow-sm shadow-primary/25"
              >
                Entrar no Modo Demonstrativo
              </button>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                placeholder="sua@conta.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  Senha
                </label>
                <Link
                  to="/recuperar-senha"
                  className="text-xs text-primary hover:underline underline-offset-2"
                >
                  Esqueceu a senha?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-4 pr-11 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPass ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPass ? <EyeSlash size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-sm shadow-primary/30"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className="text-sm text-center text-muted-foreground">
            Ainda não tem conta?{" "}
            <Link to="/cadastro" className="text-primary font-medium hover:underline underline-offset-2">
              Criar conta gratuita
            </Link>
            {" · "}
            <Link to="/vendas" className="text-primary font-medium hover:underline underline-offset-2">
              Conhecer o produto
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}