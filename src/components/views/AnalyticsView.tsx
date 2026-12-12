import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';

export const AnalyticsView: React.FC = () => {
  const { state } = useWedding();

  const BRL = (n: number) =>
    'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const totalSpent = state.budgetCats.reduce((acc, cat) => acc + cat.spent, 0);

  const confirmedGuests = state.guests.filter(g => g.rsvp === 'yes').length;
  const guestPct = Math.round((confirmedGuests / Math.max(1, state.guests.length)) * 100);

  const budgetPct = Math.round((totalSpent / Math.max(1, state.budget)) * 100);

  const bookedVendors = state.vendors.filter(v => v.status === 'booked').length;
  const vendorPct = Math.round((bookedVendors / Math.max(1, state.vendors.length)) * 100);

  const doneTasks = state.tasks.filter(t => t.done).length;
  const taskPct = Math.round((doneTasks / Math.max(1, state.tasks.length)) * 100);

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Painel</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Análises e <strong>Relatórios</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Visão geral do seu planejamento</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Confirmações</p>
          <p className="text-3xl font-bold text-emerald-600 font-serif">{guestPct}%</p>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${guestPct}%` }} />
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Orçamento Usado</p>
          <p className="text-3xl font-bold text-primary font-serif">{budgetPct}%</p>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${budgetPct}%` }} />
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Fornecedores Contratados</p>
          <p className="text-3xl font-bold text-rose-500 font-serif">{vendorPct}%</p>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-rose-500 rounded-full" style={{ width: `${vendorPct}%` }} />
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tarefas Concluídas</p>
          <p className="text-3xl font-bold text-foreground font-serif">{taskPct}%</p>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-foreground rounded-full" style={{ width: `${taskPct}%` }} />
          </div>
        </div>
      </div>

      {/* Budget Breakdown */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
        <h3 className="font-serif font-semibold text-lg">Distribuição do Orçamento</h3>
        <div className="space-y-3 pt-2">
          {state.budgetCats.map(cat => {
            const pctOfTotalSpent = totalSpent > 0 ? Math.round((cat.spent / totalSpent) * 100) : 0;
            return (
              <div key={cat.id} className="space-y-1 p-3 rounded-xl border border-border bg-background">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-foreground flex items-center gap-2">
                    <span>{cat.icon}</span> {cat.cat}
                  </span>
                  <span className="font-serif font-bold text-primary">{BRL(cat.spent)} ({pctOfTotalSpent}%)</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${pctOfTotalSpent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
