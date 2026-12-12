import React, { useState } from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2 } from 'lucide-react';

export const NotesView: React.FC = () => {
  const { state, addItem, removeItem, updateState } = useWedding();
  const [newText, setNewText] = useState('');
  const [newAuthor, setNewAuthor] = useState('');

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    addItem('notes', {
      text: newText.trim(),
      author: newAuthor.trim() || `— ${state.bride}, ${new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}`
    });
    setNewText('');
    setNewAuthor('');
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Declarações</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Declarações e <strong>Notas</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Escreva o que sente — cada memória, cada pensamento</p>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {state.notes.map((note, idx) => (
          <div
            key={note.id || idx}
            className="group relative p-5 rounded-2xl border border-border bg-card shadow-sm space-y-3 flex flex-col justify-between"
          >
            <button
              type="button"
              onClick={() => removeItem('notes', idx)}
              className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <div className="space-y-2 relative">
              <span className="text-3xl text-primary/30 font-serif leading-none">❝</span>
              <p
                contentEditable
                suppressContentEditableWarning
                onBlur={(e: React.FocusEvent<HTMLParagraphElement>) => {
                  const updated = [...state.notes];
                  updated[idx] = { ...updated[idx], text: e.currentTarget.textContent || '' };
                  updateState(prev => ({ ...prev, notes: updated }));
                }}
                className="text-sm font-serif italic text-foreground leading-relaxed outline-none"
              >
                {note.text}
              </p>
            </div>
            <p
              contentEditable
              suppressContentEditableWarning
              onBlur={(e: React.FocusEvent<HTMLParagraphElement>) => {
                const updated = [...state.notes];
                updated[idx] = { ...updated[idx], author: e.currentTarget.textContent || '' };
                updateState(prev => ({ ...prev, notes: updated }));
              }}
              className="text-xs font-semibold text-primary outline-none"
            >
              {note.author}
            </p>
          </div>
        ))}
      </div>

      {/* Add New Note Card */}
      <form onSubmit={handleAddNote} className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
        <h3 className="font-serif font-semibold text-lg">Adicionar Nova Nota</h3>

        <div className="space-y-3">
          <textarea
            rows={3}
            placeholder="Escreva sua nota..."
            value={newText}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewText(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />

          <Input
            placeholder={`Autor (ex: — ${state.bride}, junho/2026)`}
            value={newAuthor}
            onChange={e => setNewAuthor(e.target.value)}
            className="bg-background"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <span className="text-xs text-muted-foreground">Suas memórias, salvas com segurança</span>
          <Button type="submit" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
            Salvar Nota 💌
          </Button>
        </div>
      </form>
    </div>
  );
};
