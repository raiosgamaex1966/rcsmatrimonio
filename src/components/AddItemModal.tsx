import React, { useState, useEffect } from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';

export const AddItemModal: React.FC = () => {
  const { modalOpen, modalType, closeModal, addItem } = useWedding();

  const [field1, setField1] = useState('');
  const [field2, setField2] = useState('');
  const [field3, setField3] = useState('');
  const [field4, setField4] = useState('');
  const [field5, setField5] = useState('');

  useEffect(() => {
    setField1('');
    setField2('');
    setField3('');
    setField4('');
    setField5('');
  }, [modalType, modalOpen]);

  if (!modalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    switch (modalType) {
      case 'addVendor':
        addItem('vendors', {
          icon: field1.trim() || '🤝',
          name: field2.trim() || 'Novo Fornecedor',
          type: field3.trim() || 'Serviço',
          price: field4.trim() || 'R$ 0,00',
          rating: '5,0',
          contact: field5.trim() || 'contato@fornecedor.com',
          status: 'pending'
        });
        break;

      case 'addGuest':
        addItem('guests', {
          init: field1.trim().substring(0, 2).toUpperCase() || 'CV',
          name: field1.trim() || 'Novo Convidado',
          detail: field2.trim() || 'Mesa Principal',
          rsvp: (field3 || 'pending') as 'yes' | 'no' | 'pending'
        });
        break;

      case 'addPayment':
        addItem('payments', {
          icon: field1.trim() || '💰',
          name: field2.trim() || 'Fornecedor',
          due: field3.trim() || '10/06/2026',
          amount: field4.trim() || 'R$ 1.000,00',
          paid: false
        });
        break;

      case 'addBudgetCat':
        addItem('budgetCats', {
          icon: field1.trim() || '🏷️',
          cat: field2.trim() || 'Nova Categoria',
          sub: field3.trim() || 'Detalhe',
          spent: Number(field4) || 0,
          total: Number(field5) || 1000
        });
        break;

      case 'addTable':
        addItem('seatTables', {
          name: field1.trim() || 'Nova Mesa',
          cap: Number(field2) || 8,
          filled: Number(field3) || 0,
          theme: field4.trim() || 'Família'
        });
        break;

      case 'addOutfit':
        addItem('outfits', {
          icon: field1.trim() || '👗',
          name: field2.trim() || 'Novo Look',
          detail: field3.trim() || 'Detalhes do traje',
          status: (field4 || 'pending') as 'confirmed' | 'pending' | 'fitting'
        });
        break;

      case 'addMenu':
        addItem('menuItems', {
          course: field1.trim() || 'Entrada',
          dish: field2.trim() || 'Novo Prato',
          diet: field3.trim() || ''
        });
        break;

      case 'addTimeline1':
        addItem('timeline1', {
          time: field1.trim() || '09:00',
          icon: field2.trim() || '📸',
          title: field3.trim() || 'Novo Momento',
          desc: field4.trim() || 'Descrição do momento'
        });
        break;

      case 'addTimeline2':
        addItem('timeline2', {
          time: field1.trim() || '17:00',
          icon: field2.trim() || '🥂',
          title: field3.trim() || 'Novo Evento',
          desc: field4.trim() || 'Descrição do evento'
        });
        break;

      case 'addImportantDate':
        addItem('importantDates', { label: field1.trim(), done: false, due: field2.trim() });
        break;
      case 'addPreTask':
        addItem('preTasks', { label: field1.trim(), done: false, priority: 'med', due: field2.trim() });
        break;
      case 'addWeeklyTask':
        addItem('weeklyTasks', { label: field1.trim(), done: false, priority: 'med', due: field2.trim() });
        break;
      case 'addFinalTask':
        addItem('finalWeekTasks', { label: field1.trim(), done: false, priority: 'high', due: field2.trim() });
        break;
      case 'addDayTask':
        addItem('dayTasks', { label: field1.trim(), done: false, priority: 'high', due: field2.trim() });
        break;
      case 'addEmergencyItem':
        addItem('emergencyItems', { label: field1.trim(), done: false, priority: 'high' });
        break;
      case 'addVenueTask':
        addItem('venueChecklist', { label: field1.trim(), done: false, due: field2.trim() });
        break;
      case 'addFitting':
        addItem('fittings', { label: field1.trim(), done: false, due: field2.trim() });
        break;
      case 'addAccessory':
        addItem('accessories', { label: field1.trim(), done: false });
        break;
      case 'addSkincare':
        addItem('skincare', { label: field1.trim(), done: false, due: field2.trim() });
        break;
      case 'addBeauty':
        addItem('beauty', { label: field1.trim(), done: false, due: field2.trim() });
        break;
      case 'addFitness':
        addItem('fitness', { label: field1.trim(), done: false, due: field2.trim() });
        break;
      case 'addFloral':
        addItem('floral', { label: field1.trim(), done: false });
        break;
      case 'addDrink':
        addItem('drinks', { label: field1.trim(), done: false });
        break;
      case 'addTravel':
        addItem('travel', { label: field1.trim(), done: false });
        break;
      case 'addTravel2':
        addItem('travel2', { label: field1.trim(), done: false, due: field2.trim() });
        break;

      default:
        addItem('tasks', { label: field1.trim() || 'Nova Tarefa', done: false, due: field2.trim() || '' });
        break;
    }

    closeModal();
  };

  return (
    <>
      <div onClick={closeModal} className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 animate-in fade-in duration-200" />

      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg p-6 bg-card border border-border rounded-3xl shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <span className="font-serif italic text-primary text-sm font-medium">Adicionar</span>
            <h3 className="font-serif font-bold text-xl text-foreground">Novo Item</h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {modalType === 'addVendor' && (
            <>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Emoji do Fornecedor</Label>
                <Input placeholder="Ex: 📸" value={field1} onChange={e => setField1(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Nome da Empresa / Profissional</Label>
                <Input placeholder="Ex: Estúdio Lume" value={field2} onChange={e => setField2(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Tipo de Serviço</Label>
                <Input placeholder="Ex: Fotógrafo" value={field3} onChange={e => setField3(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Valor (R$)</Label>
                <Input placeholder="Ex: R$ 14.500,00" value={field4} onChange={e => setField4(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Contato (E-mail / Telefone)</Label>
                <Input placeholder="Ex: contato@empresa.com.br" value={field5} onChange={e => setField5(e.target.value)} required />
              </div>
            </>
          )}

          {modalType === 'addGuest' && (
            <>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Nome Completo</Label>
                <Input placeholder="Ex: Ana Oliveira" value={field1} onChange={e => setField1(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Detalhes (Papel / Mesa)</Label>
                <Input placeholder="Ex: Irmã da Noiva · Mesa Lavanda" value={field2} onChange={e => setField2(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Status RSVP</Label>
                <select
                  value={field3}
                  onChange={e => setField3(e.target.value)}
                  className="w-full h-10 px-3 py-2 text-sm bg-background border border-input rounded-md"
                >
                  <option value="pending">Aguardando</option>
                  <option value="yes">Confirmado</option>
                  <option value="no">Recusou</option>
                </select>
              </div>
            </>
          )}

          {modalType === 'addPayment' && (
            <>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Emoji</Label>
                <Input placeholder="Ex: 📸" value={field1} onChange={e => setField1(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Nome do Fornecedor / Serviço</Label>
                <Input placeholder="Ex: Estúdio Lume" value={field2} onChange={e => setField2(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Data de Vencimento</Label>
                <Input placeholder="Ex: 14/05/2026" value={field3} onChange={e => setField3(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Valor (R$)</Label>
                <Input placeholder="Ex: R$ 7.500,00" value={field4} onChange={e => setField4(e.target.value)} required />
              </div>
            </>
          )}

          {modalType === 'addTable' && (
            <>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Nome da Mesa</Label>
                <Input placeholder="Ex: Lavanda" value={field1} onChange={e => setField1(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Capacidade</Label>
                <Input type="number" placeholder="Ex: 8" value={field2} onChange={e => setField2(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Assentos Ocupados</Label>
                <Input type="number" placeholder="Ex: 6" value={field3} onChange={e => setField3(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label className="text-xs uppercase font-semibold text-muted-foreground">Tema / Grupo</Label>
                <Input placeholder="Ex: Família" value={field4} onChange={e => setField4(e.target.value)} required />
              </div>
            </>
          )}

          {modalType !== 'addVendor' &&
            modalType !== 'addGuest' &&
            modalType !== 'addPayment' &&
            modalType !== 'addTable' && (
              <>
                <div className="space-y-1">
                  <Label className="text-xs uppercase font-semibold text-muted-foreground">Descrição / Título</Label>
                  <Input placeholder="Digite a descrição..." value={field1} onChange={e => setField1(e.target.value)} required />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs uppercase font-semibold text-muted-foreground">Data / Horário / Detalhe (opcional)</Label>
                  <Input placeholder="Ex: 15/05 ou 10:00" value={field2} onChange={e => setField2(e.target.value)} />
                </div>
              </>
            )}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Salvar Item
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};
