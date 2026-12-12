import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, Check, X } from 'lucide-react';

export const CateringView: React.FC = () => {
  const { state, openModal, toggleTask, removeItem } = useWedding();

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Gastronomia</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Cardápio do <strong>Buffet</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Um banquete tão lindo quanto a ocasião</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Menu Table */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg flex items-center gap-2">
              🍽️ Cardápio da Recepção
            </h3>
            <Button size="sm" onClick={() => openModal('addMenu')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                  <th className="pb-2">Etapa</th>
                  <th className="pb-2">Prato</th>
                  <th className="pb-2">Restrição</th>
                  <th className="pb-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {state.menuItems.map((m, idx) => (
                  <tr key={m.id || idx} className="hover:bg-muted/40 transition-colors">
                    <td className="py-3 font-medium text-foreground">{m.course}</td>
                    <td className="py-3 text-muted-foreground">{m.dish}</td>
                    <td className="py-3">
                      {m.diet && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider bg-emerald-500/15 text-emerald-600">
                          {m.diet}
                        </span>
                      )}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => removeItem('menuItems', idx)}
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

        {/* Drinks List */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg flex items-center gap-2">
              🥂 Bebidas
            </h3>
            <Button size="sm" onClick={() => openModal('addDrink')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-2">
            {state.drinks.map((item, idx) => (
              <div
                key={item.id || idx}
                onClick={() => toggleTask('drinks', idx)}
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
                    removeItem('drinks', idx);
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
