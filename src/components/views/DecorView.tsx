import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, Check, X } from 'lucide-react';

export const DecorView: React.FC = () => {
  const { state, openModal, toggleTask, removeItem } = useWedding();

  const moodEmojis = ['🌸', '🕯️', '🌹', '✨', '🍃', '💐', '🌿', '🎀', '💎'];

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Estilo e Decoração</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Moodboard de <strong>Decoração</strong>
        </h1>
        <p className="text-sm text-muted-foreground">{state.weddingTheme} · Dando vida à sua visão</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Moodboard Card */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <h3 className="font-serif font-semibold text-lg">Quadro de Inspirações</h3>
          <div className="grid grid-cols-3 gap-3">
            {moodEmojis.map((emoji, i) => (
              <div
                key={i}
                className="aspect-square rounded-2xl border border-border bg-background flex items-center justify-center text-3xl shadow-sm hover:scale-105 transition-transform cursor-pointer"
              >
                {emoji}
              </div>
            ))}
          </div>
        </div>

        {/* Color Palette & Floral Card */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-6">
          <div className="space-y-3">
            <h3 className="font-serif font-semibold text-lg">Paleta de Cores</h3>
            <div className="flex gap-3 flex-wrap">
              {state.colorPalette.map((c, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-xl border border-border shadow-sm hover:scale-110 transition-transform cursor-pointer"
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-semibold text-lg">Plano Floral</h3>
              <Button size="sm" onClick={() => openModal('addFloral')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
                <Plus className="h-3 w-3" /> Adicionar
              </Button>
            </div>

            <div className="space-y-2">
              {state.floral.map((item, idx) => (
                <div
                  key={item.id || idx}
                  onClick={() => toggleTask('floral', idx)}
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
                      removeItem('floral', idx);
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
    </div>
  );
};
