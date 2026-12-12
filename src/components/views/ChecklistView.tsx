import React, { useState } from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, Check, X } from 'lucide-react';

export const ChecklistView: React.FC = () => {
  const { state, openModal, toggleTask, removeItem } = useWedding();
  const [activeSubTab, setActiveSubTab] = useState<'pre' | 'weekly' | 'finalweek' | 'daytasks' | 'emergency'>('pre');

  const tabConfig = [
    { key: 'pre', label: 'Pré-Casamento', stateKey: 'preTasks' as const, modalType: 'addPreTask', icon: '📋' },
    { key: 'weekly', label: 'Planejamento Semanal', stateKey: 'weeklyTasks' as const, modalType: 'addWeeklyTask', icon: '📅' },
    { key: 'finalweek', label: 'Semana Final', stateKey: 'finalWeekTasks' as const, modalType: 'addFinalTask', icon: '🗓️' },
    { key: 'daytasks', label: 'Dia do Casamento', stateKey: 'dayTasks' as const, modalType: 'addDayTask', icon: '💍' },
    { key: 'emergency', label: 'Kit de Emergência', stateKey: 'emergencyItems' as const, modalType: 'addEmergencyItem', icon: '🆘' }
  ];

  const currentTabInfo = tabConfig.find(t => t.key === activeSubTab)!;
  const currentList = state[currentTabInfo.stateKey];

  const completedCount = currentList.filter(t => t.done).length;

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Planejamento do Casamento</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Lista de <strong>Verificação</strong>
        </h1>
        <p className="text-sm text-muted-foreground">
          {completedCount} de {currentList.length} tarefas concluídas nesta seção · Vocês estão indo incrivelmente bem!
        </p>
      </div>

      {/* Tabs Header */}
      <div className="flex gap-2 p-1.5 bg-muted rounded-xl overflow-x-auto">
        {tabConfig.map(t => (
          <button
            key={t.key}
            onClick={() => setActiveSubTab(t.key as typeof activeSubTab)}
            className={`flex-1 py-2 px-3 text-xs md:text-sm font-medium rounded-lg transition-all whitespace-nowrap ${
              activeSubTab === t.key
                ? 'bg-card text-primary shadow-sm font-semibold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Checklist Card */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-semibold text-lg flex items-center gap-2">
            <span>{currentTabInfo.icon}</span> {currentTabInfo.label}
          </h3>
          <Button
            size="sm"
            onClick={() => openModal(currentTabInfo.modalType)}
            className="gap-1 bg-primary hover:bg-primary/90 text-xs"
          >
            <Plus className="h-3 w-3" /> Adicionar
          </Button>
        </div>

        <div className="space-y-2 pt-2">
          {currentList.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => toggleTask(currentTabInfo.stateKey, idx)}
              className={`group flex items-center gap-3 p-3 rounded-xl border border-border bg-background cursor-pointer hover:bg-muted/50 transition-colors ${
                item.done ? 'opacity-75' : ''
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                  item.done ? 'bg-primary border-primary text-primary-foreground' : 'border-input'
                }`}
              >
                {item.done && <Check className="h-3 w-3" />}
              </div>

              {item.priority && (
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.priority === 'high'
                      ? 'bg-rose-500'
                      : item.priority === 'med'
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                />
              )}

              <span className={`text-sm flex-1 ${item.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                {item.label}
              </span>

              {item.due && <span className="text-xs text-muted-foreground">{item.due}</span>}

              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  removeItem(currentTabInfo.stateKey, idx);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          {currentList.length === 0 && (
            <div className="text-center py-8 text-sm text-muted-foreground">Nenhuma tarefa nesta categoria.</div>
          )}
        </div>
      </div>
    </div>
  );
};
