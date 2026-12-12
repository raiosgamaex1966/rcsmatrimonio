import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Check, X } from 'lucide-react';
import { toast } from 'react-toastify';

export const VenueView: React.FC = () => {
  const { state, updateState, openModal, toggleTask, removeItem } = useWedding();

  const handleSaveVenue = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Detalhes do local salvos com sucesso ✓');
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Local do Evento</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Planejamento do <strong>Local</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Acompanhe e gerencie o local dos seus sonhos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Card */}
        <form onSubmit={handleSaveVenue} className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <h3 className="font-serif font-semibold text-lg">Detalhes do Local</h3>

          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Nome do Local</Label>
              <Input
                value={state.venueInfo.name}
                onChange={e =>
                  updateState(prev => ({ ...prev, venueInfo: { ...prev.venueInfo, name: e.target.value } }))
                }
                className="bg-background"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Endereço</Label>
              <Input
                value={state.venueInfo.address}
                onChange={e =>
                  updateState(prev => ({ ...prev, venueInfo: { ...prev.venueInfo, address: e.target.value } }))
                }
                className="bg-background"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Cerimônia</Label>
                <Input
                  value={state.venueInfo.ceremonyTime}
                  onChange={e =>
                    updateState(prev => ({ ...prev, venueInfo: { ...prev.venueInfo, ceremonyTime: e.target.value } }))
                  }
                  className="bg-background"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Recepção</Label>
                <Input
                  value={state.venueInfo.receptionTime}
                  onChange={e =>
                    updateState(prev => ({ ...prev, venueInfo: { ...prev.venueInfo, receptionTime: e.target.value } }))
                  }
                  className="bg-background"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Contato</Label>
              <Input
                value={state.venueInfo.contact}
                onChange={e =>
                  updateState(prev => ({ ...prev, venueInfo: { ...prev.venueInfo, contact: e.target.value } }))
                }
                className="bg-background"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Sinal Pago (R$)</Label>
                <Input
                  type="number"
                  value={state.venueInfo.depositPaid}
                  onChange={e =>
                    updateState(prev => ({
                      ...prev,
                      venueInfo: { ...prev.venueInfo, depositPaid: Number(e.target.value) || 0 }
                    }))
                  }
                  className="bg-background"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Saldo a Pagar (R$)</Label>
                <Input
                  type="number"
                  value={state.venueInfo.remainingBalance}
                  onChange={e =>
                    updateState(prev => ({
                      ...prev,
                      venueInfo: { ...prev.venueInfo, remainingBalance: Number(e.target.value) || 0 }
                    }))
                  }
                  className="bg-background"
                />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 mt-2">
            Salvar Alterações
          </Button>
        </form>

        {/* Venue Checklist Card */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Checklist do Local</h3>
            <Button size="sm" onClick={() => openModal('addVenueTask')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-2 pt-2">
            {state.venueChecklist.map((item, idx) => (
              <div
                key={item.id || idx}
                onClick={() => toggleTask('venueChecklist', idx)}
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
                    removeItem('venueChecklist', idx);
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
