import React, { useRef } from 'react';
import { useWedding, type ThemeType } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Download, Upload, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

export const SettingsView: React.FC = () => {
  const { state, updateState, theme, setTheme, exportData, importData, resetData } = useWedding();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Configurações salvas ✓');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = ev => {
      const content = ev.target?.result as string;
      if (content) {
        importData(content);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const themes: { id: ThemeType; label: string; color: string }[] = [
    { id: 'lavender', label: 'Sonho Lavanda', color: 'from-[#9575bf] to-[#d1b8f0]' },
    { id: 'blush', label: 'Romântico Rosé', color: 'from-[#c68f74] to-[#e8c4b0]' },
    { id: 'dark', label: 'Noite Elegante', color: 'from-[#2c1810] to-[#c68f74]' },
    { id: 'white', label: 'Branco Clássico', color: 'from-[#d0bca8] to-[#9e8060]' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Personalização</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          <strong>Configurações</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Customize sua experiência RCS Matrimônio</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Card */}
        <form onSubmit={handleSaveProfile} className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <h3 className="font-serif font-semibold text-lg">Perfil</h3>

          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Nome da Noiva</Label>
              <Input
                value={state.bride}
                onChange={e => updateState(prev => ({ ...prev, bride: e.target.value }))}
                className="bg-background"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs uppercase font-semibold text-muted-foreground">Nome do Noivo</Label>
              <Input
                value={state.groom}
                onChange={e => updateState(prev => ({ ...prev, groom: e.target.value }))}
                className="bg-background"
              />
            </div>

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
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 mt-2">
            Salvar Alterações
          </Button>
        </form>

        {/* Theme & Backup Card */}
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-6">
          {/* Theme */}
          <div className="space-y-3">
            <h3 className="font-serif font-semibold text-lg">Tema Visual</h3>
            <div className="flex gap-2 flex-wrap">
              {themes.map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${theme === t.id
                    ? 'border-primary bg-primary/10 text-primary font-semibold ring-2 ring-primary/20'
                    : 'border-border bg-background hover:bg-muted'
                    }`}
                >
                  <span className={`w-4 h-4 rounded-md bg-gradient-to-br ${t.color}`} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Backup */}
          <div className="space-y-3 pt-4 border-t border-border">
            <h3 className="font-serif font-semibold text-lg">Backup Local (JSON)</h3>
            <p className="text-xs text-muted-foreground">Exporte ou importe todos os seus dados com segurança.</p>

            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={exportData} className="gap-1.5 bg-primary hover:bg-primary/90 text-xs">
                <Download className="h-3.5 w-3.5" /> Exportar JSON
              </Button>

              <Button size="sm" variant="outline" onClick={() => fileInputRef.current?.click()} className="gap-1.5 text-xs">
                <Upload className="h-3.5 w-3.5" /> Importar JSON
              </Button>
              <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleFileChange} />

              <Button
                size="sm"
                variant="outline"
                onClick={resetData}
                className="gap-1.5 text-xs text-rose-500 hover:text-rose-600 hover:bg-rose-50 border-rose-200"
              >
                <Trash2 className="h-3.5 w-3.5" /> Apagar Tudo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
