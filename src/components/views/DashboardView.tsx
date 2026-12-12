import React, { useState, useEffect } from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Calendar, Plus, ChevronRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const DashboardView: React.FC = () => {
  const { state, setActiveTab, openModal, toggleTask } = useWedding();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(state.weddingDate).getTime();
      const now = new Date().getTime();
      const diff = isNaN(target) ? 0 : Math.max(0, target - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [state.weddingDate]);

  const BRL = (n: number) =>
    'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const totalSpent = state.budgetCats.reduce((acc, cat) => acc + cat.spent, 0);
  const remainingBudget = state.budget - totalSpent;

  const confirmedGuests = state.guests.filter(g => g.rsvp === 'yes').length;
  const pendingGuests = state.guests.filter(g => g.rsvp === 'pending').length;

  const totalTasks = state.tasks.length;
  const completedTasks = state.tasks.filter(t => t.done).length;
  const tasksProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalVendors = state.vendors.length;
  const bookedVendors = state.vendors.filter(v => v.status === 'booked').length;
  const vendorsProgress = totalVendors > 0 ? Math.round((bookedVendors / totalVendors) * 100) : 0;

  const guestsProgress = state.guests.length > 0 ? Math.round((confirmedGuests / state.guests.length) * 100) : 0;
  const budgetProgress = state.budget > 0 ? Math.min(100, Math.round((totalSpent / state.budget) * 100)) : 0;

  const overallProgress = Math.round((tasksProgress + vendorsProgress + guestsProgress + budgetProgress) / 4);

  const vendorStatusLabels: Record<string, string> = {
    booked: 'CONTRATADO',
    pending: 'PENDENTE',
    searching: 'PROCURANDO'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="font-serif italic text-primary text-xl font-medium">Bem-vindos de volta</span>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {state.bride} & {state.groom}
          </h1>
          <p className="text-sm text-muted-foreground">O grande dia se aproxima lindamente ✨</p>
        </div>
        <Button onClick={() => openModal('addGeneric')} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Adicionar Item
        </Button>
      </div>

      {/* Alert */}
      {state.payments.filter(p => !p.paid).length > 0 && (
        <div className="p-4 rounded-xl border border-primary/30 bg-primary/10 text-primary text-sm flex items-center gap-3">
          <span>💌</span>
          <div>
            {state.payments.filter(p => !p.paid).length} pagamentos pendentes · Total: {BRL(state.payments.filter(p => !p.paid).reduce((acc, p) => acc + Number(p.amount), 0))}
            {state.payments.filter(p => !p.paid).length > 0 && (
              <span className="ml-1 opacity-80">
                ({state.payments.filter(p => !p.paid).slice(0, 3).map(p => `${p.name}: ${BRL(Number(p.amount))}`).join(' · ')}
                {state.payments.filter(p => !p.paid).length > 3 ? '...' : ''})
              </span>
            )}
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Dias Restantes</p>
          <p className="text-3xl font-bold text-primary font-serif">{timeLeft.days}</p>
          <p className="text-xs text-muted-foreground">Até {state.weddingDate}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Orçamento Total</p>
          <p className="text-3xl font-bold text-foreground font-serif">{BRL(state.budget)}</p>
          <p className="text-xs text-emerald-600 font-medium">{BRL(remainingBudget)} restantes</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Convidados</p>
          <p className="text-3xl font-bold text-emerald-600 font-serif">{state.guests.length}</p>
          <p className="text-xs text-muted-foreground">{confirmedGuests} confirmados · {pendingGuests} aguardando</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Progresso</p>
          <p className="text-3xl font-bold text-rose-500 font-serif">{overallProgress}%</p>
          <p className="text-xs text-emerald-600 font-medium">{completedTasks} de {totalTasks} tarefas concluídas</p>
        </div>
      </div>

      {/* Countdown Widget & Vision Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Countdown */}
        <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-primary/90 via-primary to-primary/80 text-primary-foreground shadow-lg relative overflow-hidden">
          <div className="space-y-1 relative z-10">
            <h3 className="font-serif italic text-2xl">O Grande Dia</h3>
            <p className="text-xs uppercase tracking-widest opacity-80">Contagem Regressiva</p>
          </div>

          <div className="grid grid-cols-4 gap-3 my-6 text-center relative z-10">
            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3">
              <span className="text-3xl md:text-4xl font-bold font-serif">{timeLeft.days}</span>
              <span className="block text-[10px] uppercase tracking-widest mt-1 opacity-80">Dias</span>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3">
              <span className="text-3xl md:text-4xl font-bold font-serif">{timeLeft.hours}</span>
              <span className="block text-[10px] uppercase tracking-widest mt-1 opacity-80">Horas</span>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3">
              <span className="text-3xl md:text-4xl font-bold font-serif">{timeLeft.minutes}</span>
              <span className="block text-[10px] uppercase tracking-widest mt-1 opacity-80">Minutos</span>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3">
              <span className="text-3xl md:text-4xl font-bold font-serif">{timeLeft.seconds}</span>
              <span className="block text-[10px] uppercase tracking-widest mt-1 opacity-80">Segundos</span>
            </div>
          </div>

          <div className="text-xs font-medium opacity-90 relative z-10 flex items-center gap-2">
            <Calendar className="h-4 w-4" /> {state.weddingDate} · {state.venue}
          </div>
        </div>

        {/* Planning Vision Overview */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Visão do Planejamento</h3>
            <span className="text-xs text-muted-foreground font-medium">{overallProgress}% concluído</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>Fornecedores Contratados</span>
                <span className="text-muted-foreground">{bookedVendors} de {totalVendors}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${vendorsProgress}%` }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>Confirmações</span>
                <span className="text-muted-foreground">{confirmedGuests} de {state.guests.length}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${guestsProgress}%` }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>Orçamento Usado</span>
                <span className="text-muted-foreground">{BRL(totalSpent)}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${budgetProgress}%` }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>Tarefas</span>
                <span className="text-muted-foreground">{completedTasks} de {totalTasks}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${tasksProgress}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Tasks & Vendor Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Next Tasks */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Próximas Tarefas</h3>
            <Button variant="ghost" size="sm" onClick={() => setActiveTab('checklist')} className="gap-1 text-xs">
              Ver Todas <ChevronRight className="h-3 w-3" />
            </Button>
          </div>

          <div className="space-y-2">
            {state.tasks.slice(0, 5).map((t, idx) => (
              <div
                key={t.id || idx}
                onClick={() => toggleTask('tasks', idx)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-muted/60 transition-colors ${
                  t.done ? 'line-through text-muted-foreground' : ''
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    t.done ? 'bg-primary border-primary text-primary-foreground' : 'border-input'
                  }`}
                >
                  {t.done && <Check className="h-3 w-3" />}
                </div>
                <span className="text-sm flex-1">{t.label}</span>
                {t.due && <span className="text-xs text-muted-foreground">{t.due}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Vendors Status */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Status dos Fornecedores</h3>
            <Button variant="ghost" size="sm" onClick={() => setActiveTab('vendors')} className="gap-1 text-xs">
              Ver Todos <ChevronRight className="h-3 w-3" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {state.vendors.slice(0, 4).map(v => (
              <div key={v.id} className="p-3.5 rounded-xl border border-border bg-background space-y-2">
                <div className="flex items-start justify-between">
                  <span className="text-2xl">{v.icon}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                      v.status === 'booked'
                        ? 'bg-emerald-500/10 text-emerald-600'
                        : v.status === 'pending'
                        ? 'bg-amber-500/10 text-amber-600'
                        : 'bg-rose-500/10 text-rose-600'
                    }`}
                  >
                    {vendorStatusLabels[v.status] || v.status}
                  </span>
                </div>
                <div>
                  <h4 className="font-serif font-medium text-sm">{v.name}</h4>
                  <p className="text-xs text-muted-foreground">{v.type}</p>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold text-primary pt-1">
                  <span>{v.price}</span>
                  <span className="text-muted-foreground font-normal">⭐ {v.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
