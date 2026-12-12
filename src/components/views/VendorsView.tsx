import React from 'react';
import { useWedding, type VendorStatus } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';

export const VendorsView: React.FC = () => {
  const { state, openModal, removeItem } = useWedding();

  const statusMap: Record<VendorStatus, { label: string; style: string }> = {
    booked: { label: 'CONTRATADO', style: 'bg-emerald-500/15 text-emerald-600' },
    pending: { label: 'PENDENTE', style: 'bg-amber-500/15 text-amber-600' },
    searching: { label: 'PROCURANDO', style: 'bg-rose-500/15 text-rose-600' }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-serif italic text-primary text-xl font-medium">Gestão de Fornecedores</span>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Central de <strong>Fornecedores</strong>
          </h1>
          <p className="text-sm text-muted-foreground">Todos os seus fornecedores em um só lugar</p>
        </div>
        <Button onClick={() => openModal('addVendor')} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Adicionar Fornecedor
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {state.vendors.map((v, idx) => {
          const statusInfo = statusMap[v.status] || statusMap.pending;
          return (
            <div
              key={v.id || idx}
              className="p-5 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{v.icon}</span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${statusInfo.style}`}>
                    {statusInfo.label}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-foreground">{v.name}</h3>
                  <p className="text-xs text-muted-foreground">{v.type}</p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-base text-primary">{v.price}</span>
                  <span className="text-xs text-muted-foreground">⭐ {v.rating}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{v.contact}</p>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeItem('vendors', idx)}
                  className="w-full text-xs text-rose-500 hover:text-rose-600 hover:bg-rose-50 border-rose-200 gap-1.5"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remover
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
