import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export const TimelineView: React.FC = () => {
  const { state, openModal } = useWedding();

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Dia do Casamento</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          <strong>Cronograma</strong> do Evento
        </h1>
        <p className="text-sm text-muted-foreground">Cada momento do seu dia perfeito</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline 1: Preparação */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">🌅 Preparação</h3>
            <Button size="sm" onClick={() => openModal('addTimeline1')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-6 relative pl-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-border pt-2">
            {state.timeline1.map(item => (
              <div key={item.id} className="relative flex items-start gap-4">
                <span className="absolute -left-6 top-0.5 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs shadow-sm">
                  {item.icon}
                </span>
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{item.time}</span>
                  <h4 className="font-serif font-semibold text-base">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline 2: Cerimônia e Recepção */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">💍 Cerimônia e Recepção</h3>
            <Button size="sm" onClick={() => openModal('addTimeline2')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-6 relative pl-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-border pt-2">
            {state.timeline2.map(item => (
              <div key={item.id} className="relative flex items-start gap-4">
                <span className="absolute -left-6 top-0.5 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs shadow-sm">
                  {item.icon}
                </span>
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{item.time}</span>
                  <h4 className="font-serif font-semibold text-base">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
