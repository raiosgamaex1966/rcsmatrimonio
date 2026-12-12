import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export const BudgetView: React.FC = () => {
  const { state, openModal, togglePayment } = useWedding();

  const BRL = (n: number) =>
    'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const totalSpent = state.budgetCats.reduce((acc, cat) => acc + cat.spent, 0);
  const remainingBudget = state.budget - totalSpent;
  const spentPct = Math.min(100, Math.round((totalSpent / Math.max(1, state.budget)) * 100));
  const sinaisPagos = state.payments.filter(p => p.paid).reduce((acc, p) => acc + Number(p.amount), 0);

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Planejamento Financeiro</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Planejador de <strong>Orçamento</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Cada detalhe, cada real — perfeitamente planejado</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Orçamento Total</p>
          <p className="text-3xl font-bold text-primary font-serif">{BRL(state.budget)}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Valor Gasto</p>
          <p className="text-3xl font-bold text-foreground font-serif">{BRL(totalSpent)}</p>
          <p className="text-xs text-muted-foreground">{spentPct}% utilizado</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Restante</p>
          <p className={`text-3xl font-bold font-serif ${remainingBudget >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>{BRL(remainingBudget)}</p>
          <p className={`text-xs font-medium ${remainingBudget >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
            {remainingBudget >= 0 ? 'Dentro do orçamento ✓' : 'Acima do orçamento!'}
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sinais Pagos</p>
          <p className="text-3xl font-bold text-rose-500 font-serif">{BRL(sinaisPagos)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Categories Card */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Categorias de Despesa</h3>
            <Button size="sm" onClick={() => openModal('addBudgetCat')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar Categoria
            </Button>
          </div>

          <div className="space-y-4 pt-2">
            {state.budgetCats.map(cat => {
              const pct = cat.total > 0 ? Math.min(100, Math.round((cat.spent / cat.total) * 100)) : 0;
              return (
                <div key={cat.id} className="space-y-1.5 p-3 rounded-xl border border-border bg-background">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-base">
                        {cat.icon}
                      </span>
                      <div>
                        <h4 className="font-medium text-sm">{cat.cat}</h4>
                        <p className="text-xs text-muted-foreground">{cat.sub}</p>
                      </div>
                    </div>
                    <div className="text-right text-xs">
                      <span className="font-bold text-foreground">{BRL(cat.spent)}</span>
                      <span className="text-muted-foreground"> / {BRL(cat.total)}</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payments Card */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Pagamentos a Fornecedores</h3>
            <Button size="sm" onClick={() => openModal('addPayment')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-3 pt-2">
            {state.payments.map((p, idx) => (
              <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl border border-border bg-background">
                <span className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-lg">
                  {p.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm truncate">{p.name}</h4>
                  <p className="text-xs text-muted-foreground">Vence {p.due}</p>
                </div>
                <div className="text-right">
                  <span className="font-serif font-bold text-sm text-primary">{BRL(Number(p.amount))}</span>
                </div>
                <button
                  type="button"
                  onClick={() => togglePayment(idx)}
                  className={`w-9 h-5 rounded-full transition-colors relative flex items-center px-0.5 ${
                    p.paid ? 'bg-primary' : 'bg-muted border border-input'
                  }`}
                  title={p.paid ? 'Pago' : 'Não pago'}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                      p.paid ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
