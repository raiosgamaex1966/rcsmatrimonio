import React, { useState } from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, X } from 'lucide-react';
import { toast } from 'react-toastify';

export const CoupleView: React.FC = () => {
  const { state, updateState, openModal, removeItem } = useWedding();
  const [newColor, setNewColor] = useState('#9575bf');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Perfil do casal atualizado com sucesso ✓');
  };

  const handleAddColor = () => {
    if (!newColor) return;
    if (state.colorPalette.includes(newColor)) {
      toast.error('Esta cor já existe na paleta.');
      return;
    }
    updateState(prev => ({ ...prev, colorPalette: [...prev.colorPalette, newColor] }));
    toast.success('Cor adicionada à paleta ✓');
  };

  const handleRemoveColor = (indexToRemove: number) => {
    updateState(prev => ({
      ...prev,
      colorPalette: prev.colorPalette.filter((_, idx) => idx !== indexToRemove)
    }));
    toast.success('Cor removida');
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Nossa História</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          {state.bride} & {state.groom}
        </h1>
        <p className="text-sm text-muted-foreground">Uma história de amor digna de ser celebrada para sempre</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Card */}
        <form onSubmit={handleSave} className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <h3 className="font-serif font-semibold text-lg">Dados do Casal</h3>

          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Noiva</Label>
              <Input
                value={state.bride}
                onChange={e => updateState(prev => ({ ...prev, bride: e.target.value }))}
                className="bg-background"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Noivo</Label>
              <Input
                value={state.groom}
                onChange={e => updateState(prev => ({ ...prev, groom: e.target.value }))}
                className="bg-background"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Data do Casamento</Label>
                <Input
                  type="date"
                  value={state.weddingDate}
                  onChange={e => updateState(prev => ({ ...prev, weddingDate: e.target.value }))}
                  className="bg-background"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Data do Noivado</Label>
                <Input
                  type="date"
                  value={state.engagementDate}
                  onChange={e => updateState(prev => ({ ...prev, engagementDate: e.target.value }))}
                  className="bg-background"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Local</Label>
              <Input
                value={state.venue}
                onChange={e => updateState(prev => ({ ...prev, venue: e.target.value }))}
                className="bg-background"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Orçamento Total (R$)</Label>
              <Input
                type="number"
                value={state.budget}
                onChange={e => updateState(prev => ({ ...prev, budget: Number(e.target.value) || 0 }))}
                className="bg-background"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Tema do Casamento</Label>
              <select
                value={state.weddingTheme}
                onChange={e => updateState(prev => ({ ...prev, weddingTheme: e.target.value }))}
                className="w-full h-10 px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option>Jardim Romântico Lavanda</option>
                <option>Branco Clássico Luxo</option>
                <option>Rústico Boho</option>
                <option>Minimalista Moderno</option>
              </select>
            </div>
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 mt-2">
            Salvar Alterações
          </Button>
        </form>

        {/* Story & Dates Card */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
            <h3 className="font-serif font-semibold text-lg">Nossa História de Amor</h3>
            <div className="p-4 rounded-xl border border-border bg-background/50 space-y-2 relative">
              <span className="text-3xl text-primary/30 font-serif leading-none">❝</span>
              <p
                contentEditable
                suppressContentEditableWarning
                onBlur={e =>
                  updateState(prev => ({ ...prev, loveStory: e.currentTarget.textContent || '' }))
                }
                className="text-sm font-serif italic text-foreground leading-relaxed outline-none"
              >
                {state.loveStory}
              </p>
              <p className="text-xs font-semibold text-primary">
                — {state.bride || 'Noiva'}{state.groom ? ` & ${state.groom}` : ''}{state.engagementDate ? `, ${state.engagementDate}` : ''}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <h3 className="font-serif font-semibold text-lg">Datas Importantes</h3>
              <Button size="sm" onClick={() => openModal('addImportantDate')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
                <Plus className="h-3 w-3" /> Adicionar
              </Button>
            </div>

            <div className="space-y-2">
              {state.importantDates.map((item, idx) => (
                <div key={item.id || idx} className="group flex justify-between items-center p-3 rounded-lg border border-border bg-background text-sm">
                  <span>{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-primary">{item.due}</span>
                    <button
                      type="button"
                      onClick={() => removeItem('importantDates', idx)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
              {state.importantDates.length === 0 && (
                <div className="text-center py-4 text-xs text-muted-foreground">Nenhuma data importante cadastrada.</div>
              )}
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-serif font-semibold text-lg">Paleta de Cores</h3>
              <div className="flex gap-2 flex-wrap items-center">
                {state.colorPalette.map((c, i) => (
                  <div key={i} className="group relative">
                    <div
                      className="w-10 h-10 rounded-xl border border-border shadow-sm transition-transform group-hover:scale-105"
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveColor(i)}
                      className="absolute -top-1.5 -right-1.5 bg-card border border-border rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:text-rose-500 shadow-xs"
                      title="Remover cor"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}

                <div className="flex items-center gap-1.5 ml-2">
                  <input
                    type="color"
                    value={newColor}
                    onChange={e => setNewColor(e.target.value)}
                    className="w-9 h-9 p-0.5 rounded-lg border border-border bg-background cursor-pointer"
                  />
                  <Button size="sm" variant="outline" onClick={handleAddColor} className="h-9 px-2 text-xs">
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
