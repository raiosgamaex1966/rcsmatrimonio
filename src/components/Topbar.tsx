import React from 'react';
import { useWedding, type ThemeType } from '@/contexts/WeddingContext';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, Search, Bell, LogOut, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Topbar: React.FC = () => {
  const {
    activeTab,
    setSidebarOpen,
    notifOpen,
    setNotifOpen,
    theme,
    setTheme,
    searchQuery,
    setSearchQuery,
    openModal
  } = useWedding();

  const { signOut, isDemoMode } = useAuth();

  const titleMap: Record<string, string> = {
    dashboard: 'Painel do Casamento — Planejamento',
    couple: 'Perfil do Casal — Nossa História',
    budget: 'Planejador de Orçamento — Financeiro',
    checklist: 'Lista de Verificação — Tarefas',
    timeline: 'Cronograma — Dia do Casamento',
    guests: 'Lista de Convidados — RSVP',
    seating: 'Mapa de Mesas — Disposição',
    venue: 'Planejamento do Local — Evento',
    vendors: 'Central de Fornecedores — Gestão',
    decor: 'Decoração e Estilo — Moodboard',
    outfits: 'Trajes e Looks — Vestuário',
    beauty: 'Beleza e Bem-Estar — Preparativos',
    catering: 'Cardápio do Buffet — Gastronomia',
    honeymoon: 'Lua de Mel — Viagem',
    gallery: 'Galeria e Memórias — Fotos',
    analytics: 'Análises e Relatórios — Métricas',
    notes: 'Declarações e Notas — Mensagens',
    settings: 'Configurações — Preferências'
  };

  const themes: { id: ThemeType; title: string; style: string }[] = [
    { id: 'lavender', title: 'Sonho Lavanda', style: 'from-[#9575bf] to-[#d1b8f0]' },
    { id: 'blush', title: 'Romântico Rosé', style: 'from-[#c68f74] to-[#e8c4b0]' },
    { id: 'dark', title: 'Noite Elegante', style: 'from-[#2c1810] to-[#c68f74]' },
    { id: 'white', title: 'Branco Clássico', style: 'from-[#d0bca8] to-[#9e8060]' }
  ];

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h2 className="font-serif italic text-sm md:text-base text-muted-foreground hidden sm:block">
          <strong className="font-semibold text-foreground font-sans not-italic">
            {titleMap[activeTab]?.split(' — ')[0] || 'RCS Matrimônio'}
          </strong>{' '}
          — {titleMap[activeTab]?.split(' — ')[1] || 'Casamento'}
        </h2>
      </div>

      {/* Global Search Bar */}
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border bg-background w-56 text-xs text-muted-foreground">
        <Search className="h-3.5 w-3.5" />
        <input
          type="text"
          placeholder="Buscar..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="bg-transparent border-none outline-none text-foreground text-xs w-full"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {isDemoMode && (
          <span
            className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-primary/10 text-primary border border-primary/20"
            title="Operando em modo demonstrativo com armazenamento local"
          >
            Modo Demo
          </span>
        )}
        {/* Theme Pills */}
        <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl border border-border bg-background">
          {themes.map(t => (
            <button
              key={t.id}
              type="button"
              title={t.title}
              onClick={() => setTheme(t.id)}
              className={`w-4 h-4 rounded-md bg-gradient-to-br ${t.style} transition-transform ${theme === t.id ? 'scale-125 ring-2 ring-primary' : 'hover:scale-110'
                }`}
            />
          ))}
        </div>

        {/* Notifications Toggle */}
        <button
          type="button"
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative p-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          title="Notificações"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-card" />
        </button>

        {/* Logout */}
        <button
          type="button"
          onClick={signOut}
          className="p-2 rounded-xl border border-border text-muted-foreground hover:text-rose-600 hover:bg-rose-50 transition-colors"
          title="Sair"
        >
          <LogOut className="h-4 w-4" />
        </button>

        {/* Quick Add */}
        <Button size="sm" onClick={() => openModal('addGeneric')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
          <Plus className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Adicionar</span>
        </Button>
      </div>
    </header>
  );
};
