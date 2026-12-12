import React from 'react';
import { useWedding, type OutfitStatus } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, Check, X } from 'lucide-react';

export const OutfitsView: React.FC = () => {
  const { state, openModal, toggleTask, removeItem } = useWedding();

  const statusMap: Record<OutfitStatus, { label: string; style: string }> = {
    confirmed: { label: 'CONFIRMADO', style: 'bg-emerald-500/15 text-emerald-600' },
    pending: { label: 'PENDENTE', style: 'bg-amber-500/15 text-amber-600' },
    fitting: { label: 'EM PROVA', style: 'bg-rose-500/15 text-rose-600' }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-serif italic text-primary text-xl font-medium">Estilo e Moda</span>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Trajes e <strong>Looks</strong>
          </h1>
          <p className="text-sm text-muted-foreground">Cada look, perfeitamente registrado</p>
        </div>
        <Button onClick={() => openModal('addOutfit')} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Adicionar Look
        </Button>
      </div>

      {/* Outfits Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.outfits.map((o, idx) => {
          const statusInfo = statusMap[o.status] || statusMap.pending;
          return (
            <div key={o.id || idx} className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-3">
              <div className="text-4xl">{o.icon}</div>
              <div>
                <h3 className="font-serif font-bold text-base text-foreground">{o.name}</h3>
                <p className="text-xs text-muted-foreground">{o.detail}</p>
              </div>
              <div className="pt-2 border-t border-border flex justify-between items-center">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${statusInfo.style}`}>
                  {statusInfo.label}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem('outfits', idx)}
                  className="text-xs text-muted-foreground hover:text-rose-500"
                >
                  Remover
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fittings & Accessories Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Provas do Vestido */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Provas do Vestido</h3>
            <Button size="sm" onClick={() => openModal('addFitting')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-2">
            {state.fittings.map((item, idx) => (
              <div
                key={item.id || idx}
                onClick={() => toggleTask('fittings', idx)}
                className="group flex items-center gap-3 p-3 rounded-xl border border-border bg-background cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    item.done ? 'bg-primary border-primary text-primary-foreground' : 'border-input'
                  }`}
                >
                  {item.done && <Check className="h-3 w-3" />}
                </div>
                <span className={`text-sm flex-1 ${item.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                  {item.label}
                </span>
                {item.due && <span className="text-xs text-muted-foreground">{item.due}</span>}
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    removeItem('fittings', idx);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Acessórios */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Acessórios</h3>
            <Button size="sm" onClick={() => openModal('addAccessory')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-2">
            {state.accessories.map((item, idx) => (
              <div
                key={item.id || idx}
                onClick={() => toggleTask('accessories', idx)}
                className="group flex items-center gap-3 p-3 rounded-xl border border-border bg-background cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    item.done ? 'bg-primary border-primary text-primary-foreground' : 'border-input'
                  }`}
                >
                  {item.done && <Check className="h-3 w-3" />}
                </div>
                <span className={`text-sm flex-1 ${item.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                  {item.label}
                </span>
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    removeItem('accessories', idx);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
