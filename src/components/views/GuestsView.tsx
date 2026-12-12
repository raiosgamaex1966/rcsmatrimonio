import React, { useState } from 'react';
import { useWedding, type RSVPStatus } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';

export const GuestsView: React.FC = () => {
  const { state, openModal, removeItem } = useWedding();
  const [filter, setFilter] = useState<string>('all');

  const total = state.guests.length;
  const confirmed = state.guests.filter(g => g.rsvp === 'yes').length;
  const declined = state.guests.filter(g => g.rsvp === 'no').length;
  const pending = state.guests.filter(g => g.rsvp === 'pending').length;

  const filteredGuests = state.guests.filter(g => {
    if (filter === 'all') return true;
    return g.rsvp === filter;
  });

  const rsvpLabels: Record<RSVPStatus, { label: string; style: string }> = {
    yes: { label: 'CONFIRMADO', style: 'bg-emerald-500/15 text-emerald-600' },
    no: { label: 'RECUSOU', style: 'bg-rose-500/15 text-rose-600' },
    pending: { label: 'AGUARDANDO', style: 'bg-primary/10 text-primary' }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Gestão de Convidados</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Lista de <strong>Convidados</strong>
        </h1>
        <p className="text-sm text-muted-foreground">
          {total} convidados · {confirmed} confirmados · {pending} aguardando
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Convidados</p>
          <p className="text-3xl font-bold text-primary font-serif">{total}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Confirmados ✓</p>
          <p className="text-3xl font-bold text-emerald-600 font-serif">{confirmed}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recusaram</p>
          <p className="text-3xl font-bold text-rose-500 font-serif">{declined}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Aguardando</p>
          <p className="text-3xl font-bold text-amber-500 font-serif">{pending}</p>
        </div>
      </div>

      {/* Guest Directory Card */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-serif font-semibold text-lg">Diretório de Convidados</h3>
          <div className="flex items-center gap-2">
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="h-9 text-xs px-3 py-1 bg-background border border-input rounded-md focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="all">Todos ({total})</option>
              <option value="yes">Confirmados ({confirmed})</option>
              <option value="pending">Aguardando ({pending})</option>
              <option value="no">Recusaram ({declined})</option>
            </select>

            <Button size="sm" onClick={() => openModal('addGuest')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar Convidado
            </Button>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          {filteredGuests.map((g, idx) => {
            const rsvpInfo = rsvpLabels[g.rsvp] || rsvpLabels.pending;
            return (
              <div
                key={g.id || idx}
                className="group flex items-center gap-3 p-3 rounded-xl border border-border bg-background hover:bg-muted/40 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground font-serif font-bold flex items-center justify-center text-xs shrink-0">
                  {g.init}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-foreground truncate">{g.name}</h4>
                  <p className="text-xs text-muted-foreground truncate">{g.detail}</p>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${rsvpInfo.style}`}>
                  {rsvpInfo.label}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem('guests', idx)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            );
          })}
          {filteredGuests.length === 0 && (
            <div className="text-center py-8 text-sm text-muted-foreground">Nenhum convidado encontrado nesta categoria.</div>
          )}
        </div>
      </div>
    </div>
  );
};
