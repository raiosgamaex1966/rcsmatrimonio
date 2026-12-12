import React from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { X, DollarSign, Mail, Flower2, Shirt } from 'lucide-react';

export const NotificationsDrawer: React.FC = () => {
  const { notifOpen, setNotifOpen, state } = useWedding();

  if (!notifOpen) return null;

  const notifications = [];

  const pendingPayments = state.payments.filter(p => !p.paid);
  if (pendingPayments.length > 0) {
    notifications.push({
      id: 'notif-pay',
      icon: <DollarSign className="h-4 w-4 text-amber-500" />,
      title: 'Pagamento pendente',
      time: 'Agora',
      body: `Você tem ${pendingPayments.length} pagamento(s) pendente(s) totalizando R$ ${pendingPayments.reduce((acc, p) => acc + Number(p.amount), 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}.`
    });
  }

  const pendingGuests = state.guests.filter(g => g.rsvp === 'pending');
  if (pendingGuests.length > 0) {
    notifications.push({
      id: 'notif-rsvp',
      icon: <Mail className="h-4 w-4 text-primary" />,
      title: 'Lembrete de RSVP',
      time: 'Agora',
      body: `${pendingGuests.length} convidados ainda não responderam ao convite.`
    });
  }

  const bookedVendors = state.vendors.filter(v => v.status === 'booked');
  if (bookedVendors.length > 0) {
    notifications.push({
      id: 'notif-vendor',
      icon: <Flower2 className="h-4 w-4 text-emerald-500" />,
      title: 'Fornecedores confirmados',
      time: 'Agora',
      body: `Você já contratou ${bookedVendors.length} fornecedores para o grande dia!`
    });
  }

  const pendingTasks = state.tasks.filter(t => !t.done);
  if (pendingTasks.length > 0) {
    notifications.push({
      id: 'notif-tasks',
      icon: <Shirt className="h-4 w-4 text-rose-500" />,
      title: 'Tarefas pendentes',
      time: 'Agora',
      body: `Faltam ${pendingTasks.length} tarefas na sua lista principal.`
    });
  }

  return (
    <>
      {/* Overlay */}
      <div onClick={() => setNotifOpen(false)} className="fixed inset-0 bg-black/30 backdrop-blur-xs z-50" />

      {/* Drawer */}
      <aside className="fixed top-0 bottom-0 right-0 z-50 w-80 max-w-full bg-card border-l border-border shadow-2xl p-6 overflow-y-auto space-y-6 flex flex-col justify-between animate-in slide-in-from-right duration-300">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h3 className="font-serif font-semibold text-lg text-foreground">Notificações</h3>
            <button
              type="button"
              onClick={() => setNotifOpen(false)}
              className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-3">
            {notifications.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">Nenhuma notificação no momento.</p>
            ) : (
              notifications.map(n => (
                <div key={n.id} className="p-4 rounded-xl border border-border bg-background space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-md bg-muted">{n.icon}</span>
                    <h4 className="font-semibold text-xs text-foreground flex-1">{n.title}</h4>
                    <span className="text-[10px] text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed pl-7">{n.body}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
