import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, Check, X } from 'lucide-react';

export const BeautyView: React.FC = () => {
  const { state, openModal, toggleTask, removeItem } = useWedding();

  const sections = [
    { title: '💆 Skincare', stateKey: 'skincare' as const, modalType: 'addSkincare' },
    { title: '💄 Cabelo e Maquiagem', stateKey: 'beauty' as const, modalType: 'addBeauty' },
    { title: '🏃 Fitness', stateKey: 'fitness' as const, modalType: 'addFitness' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Bem-Estar</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Beleza e <strong>Bem-Estar</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Radiante no dia do casamento — por dentro e por fora</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sections.map(s => {
          const list = state[s.stateKey];
          return (
            <div key={s.stateKey} className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-semibold text-lg">{s.title}</h3>
                <Button size="sm" onClick={() => openModal(s.modalType)} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
                  <Plus className="h-3 w-3" /> Adicionar
                </Button>
              </div>

              <div className="space-y-2">
                {list.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    onClick={() => toggleTask(s.stateKey, idx)}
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
                        removeItem(s.stateKey, idx);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
