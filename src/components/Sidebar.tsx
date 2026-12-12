import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { useAuth } from '@/contexts/AuthContext';
import {
  House,
  Heart,
  CurrencyDollar,
  CheckSquare,
  Clock,
  Users,
  Armchair,
  MapPin,
  Briefcase,
  Flower,
  TShirt,
  Sparkle,
  ForkKnife,
  Airplane,
  Image as ImageIcon,
  ChartBar,
  Note,
  Gear,
  SignOut,
  X,
  Diamond,
} from '@phosphor-icons/react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface NavCategory {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC = () => {
  const { state, activeTab, setActiveTab, sidebarOpen, setSidebarOpen } = useWedding();
  const { signOut } = useAuth();

  const categories: NavCategory[] = [
    {
      title: 'Visão Geral',
      items: [
        { id: 'dashboard', label: 'Painel', icon: <House weight="duotone" size={16} /> },
        { id: 'couple', label: 'Perfil do Casal', icon: <Heart weight="duotone" size={16} /> },
      ],
    },
    {
      title: 'Planejamento',
      items: [
        { id: 'budget', label: 'Orçamento', icon: <CurrencyDollar weight="duotone" size={16} /> },
        { id: 'checklist', label: 'Lista de Tarefas', icon: <CheckSquare weight="duotone" size={16} /> },
        { id: 'timeline', label: 'Cronograma', icon: <Clock weight="duotone" size={16} /> },
      ],
    },
    {
      title: 'Convidados e Local',
      items: [
        { id: 'guests', label: 'Convidados', icon: <Users weight="duotone" size={16} /> },
        { id: 'seating', label: 'Mapa de Mesas', icon: <Armchair weight="duotone" size={16} /> },
        { id: 'venue', label: 'Local do Evento', icon: <MapPin weight="duotone" size={16} /> },
      ],
    },
    {
      title: 'Fornecedores',
      items: [
        { id: 'vendors', label: 'Fornecedores', icon: <Briefcase weight="duotone" size={16} /> },
      ],
    },
    {
      title: 'Estilo',
      items: [
        { id: 'decor', label: 'Decoração', icon: <Flower weight="duotone" size={16} /> },
        { id: 'outfits', label: 'Trajes', icon: <TShirt weight="duotone" size={16} /> },
        { id: 'beauty', label: 'Beleza', icon: <Sparkle weight="duotone" size={16} /> },
      ],
    },
    {
      title: 'Gastronomia',
      items: [
        { id: 'catering', label: 'Cardápio', icon: <ForkKnife weight="duotone" size={16} /> },
      ],
    },
    {
      title: 'Pós-Casamento',
      items: [
        { id: 'honeymoon', label: 'Lua de Mel', icon: <Airplane weight="duotone" size={16} /> },
        { id: 'gallery', label: 'Galeria', icon: <ImageIcon weight="duotone" size={16} /> },
      ],
    },
    {
      title: 'Relatórios',
      items: [
        { id: 'analytics', label: 'Análises', icon: <ChartBar weight="duotone" size={16} /> },
        { id: 'notes', label: 'Notas', icon: <Note weight="duotone" size={16} /> },
        { id: 'settings', label: 'Configurações', icon: <Gear weight="duotone" size={16} /> },
      ],
    },
  ];

  const getInitials = (b: string, g: string) => {
    return `${b.charAt(0)}${g.charAt(0)}`.toUpperCase() || '💍';
  };

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-[260px] border-r border-border bg-sidebar flex flex-col transition-transform duration-300 ease-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
              <Diamond weight="duotone" size={18} className="text-primary" />
            </div>
            <div className="leading-none">
              <span className="font-display text-base font-medium text-primary tracking-tight">RCS Matrimônio</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Fechar menu"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5" aria-label="Navegação principal">
          {categories.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-0.5">
              <p className="px-2.5 mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground/70">
                {cat.title}
              </p>
              {cat.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-${item.id}`}
                    onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-all ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                    }`}
                  >
                    <span className={`${isActive ? 'text-primary' : 'text-muted-foreground'} transition-colors`}>
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 pb-4 pt-2 border-t border-border space-y-2 shrink-0">
          <button
            onClick={() => { setActiveTab('couple'); setSidebarOpen(false); }}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-muted/60 hover:bg-muted transition-colors group"
            aria-label="Ir para Perfil do Casal"
          >
            <div className="w-8 h-8 rounded-full bg-primary/15 text-primary font-display font-bold text-xs flex items-center justify-center shrink-0">
              {getInitials(state.bride, state.groom)}
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-xs font-semibold text-foreground truncate">
                {state.bride && state.groom ? `${state.bride} & ${state.groom}` : 'Meu Casamento'}
              </p>
              <p className="text-[10px] text-primary/80 font-mono truncate">{state.weddingDate || 'Data não definida'}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={signOut}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium text-destructive/80 hover:text-destructive hover:bg-destructive/8 transition-colors"
          >
            <SignOut size={14} weight="bold" />
            Sair da conta
          </button>
        </div>
      </aside>
    </>
  );
};
