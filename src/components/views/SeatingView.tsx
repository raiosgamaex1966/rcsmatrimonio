import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';

export const SeatingView: React.FC = () => {
  const { state, openModal, removeItem } = useWedding();

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Disposição</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Mapa de <strong>Mesas</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Organize as mesas do seu evento</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visual Map */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <h3 className="font-serif font-semibold text-lg">Mapa Visual</h3>
          <div className="flex flex-wrap gap-4 justify-center py-6">
            {state.seatTables.map(t => (
              <div
                key={t.id}
                className="w-28 h-28 rounded-full border-2 border-primary/40 bg-gradient-to-br from-background to-primary/5 flex flex-col items-center justify-center p-2 text-center shadow-sm hover:border-primary hover:shadow-md transition-all cursor-pointer"
              >
                <span className="font-serif italic font-bold text-sm text-primary leading-tight">{t.name}</span>
                <span className="text-[10px] text-muted-foreground mt-1">
                  {t.filled}/{t.cap}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Table Details */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Detalhes das Mesas</h3>
            <Button size="sm" onClick={() => openModal('addTable')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar Mesa
            </Button>
          </div>

          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                  <th className="pb-2">Mesa</th>
                  <th className="pb-2">Capacidade</th>
                  <th className="pb-2">Ocupada</th>
                  <th className="pb-2">Tema</th>
                  <th className="pb-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {state.seatTables.map((t, idx) => (
                  <tr key={t.id || idx} className="hover:bg-muted/40 transition-colors">
                    <td className="py-3 font-medium text-foreground">{t.name}</td>
                    <td className="py-3 text-muted-foreground">{t.cap}</td>
                    <td className="py-3 text-foreground font-semibold">{t.filled}</td>
                    <td className="py-3 text-xs text-muted-foreground">{t.theme}</td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => removeItem('seatTables', idx)}
                        className="p-1 text-muted-foreground hover:text-rose-500 rounded transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
