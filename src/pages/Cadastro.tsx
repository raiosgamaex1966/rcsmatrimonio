import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";
import { Eye, EyeSlash, Diamond, User, Buildings } from "@phosphor-icons/react";
import { motion } from "motion/react";

export default function Cadastro() {
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const [fullName, setFullName] = useState("");
  const [tenantName, setTenantName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.functions.invoke("cadastro", {
      body: { email, password, full_name: fullName, tenant_name: tenantName },
    });
    if (error || data?.error) {
      setLoading(false);
      toast.error(data?.error ?? error?.message ?? "Erro ao cadastrar");
      return;
    }
    const { data: login } = await supabase.functions.invoke("login", { body: { email, password } });
    if (login?.session) {
      await supabase.auth.setSession({
        access_token: login.session.access_token,
        refresh_token: login.session.refresh_token,
      });
    }
    await refresh();
    setLoading(false);
    toast.success("Bem-vinda ao RCS Matrimônio!");
    navigate("/");
  }

  const Field = ({
    id,
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    icon,
    extra,
  }: {
    id: string;
    label: string;
    type?: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
    icon?: React.ReactNode;
    extra?: React.ReactNode;
  }) => (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={type}
          required
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-11 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${icon ? "pl-10 pr-4" : "px-4"}`}
        />
        {extra}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Visual panel */}
      <div className="auth-panel-visual relative hidden lg:flex flex-col justify-between p-14 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: '256px',
          }}
        />
        <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -right-20 w-[340px] h-[340px] rounded-full border border-white/10" />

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

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-4"
        >
          <p className="font-display text-white/90 text-4xl font-normal leading-[1.2] tracking-tight max-w-sm italic">
            "Cada detalhe importa. Comece a planejar hoje."
          </p>
          <p className="text-white/55 text-sm">
            Crie seu espaço de planejamento em segundos e tenha tudo organizado.
          </p>
        </motion.div>
      </div>

      {/* Form panel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-center px-6 py-16 sm:px-16 lg:px-20"
      >
        <div className="flex items-center gap-2.5 mb-10 lg:hidden">
          <Diamond weight="duotone" size={22} className="text-primary" />
          <span className="font-display text-primary text-lg font-medium">RCS Matrimônio</span>
        </div>

        <div className="max-w-sm w-full mx-auto space-y-7">
          <div className="space-y-1.5">
            <h1 className="font-display text-3xl font-medium text-foreground tracking-tight">
              Crie sua conta
            </h1>
            <p className="text-muted-foreground text-sm">
              Configure seu espaço de casamento em segundos.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <Field
              id="fullName"
              label="Seu nome"
              value={fullName}
              onChange={setFullName}
              placeholder="Ex: Ana Souza"
              icon={<User size={16} />}
            />
            <Field
              id="tenantName"
              label="Nome do espaço"
              value={tenantName}
              onChange={setTenantName}
              placeholder="Ex: Casamento da Ana"
              icon={<Buildings size={16} />}
            />
            <Field
              id="email"
              label="E-mail"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="sua@conta.com"
            />
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                Senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  required
                  minLength={6}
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
              className="w-full h-11 mt-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-sm shadow-primary/30"
            >
              {loading ? "Criando conta..." : "Criar conta gratuita"}
            </button>
          </form>

          <p className="text-sm text-center text-muted-foreground">
            Já tem uma conta?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline underline-offset-2">
              Entrar
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}