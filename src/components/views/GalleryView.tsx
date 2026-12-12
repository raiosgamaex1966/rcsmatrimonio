import React, { useRef, useState } from 'react';
import { useWedding } from '@/contexts/WeddingContext';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

export const GalleryView: React.FC = () => {
  const { state, updateState, removeItem } = useWedding();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = e => {
          if (e.target?.result) {
            updateState(prev => ({ ...prev, photos: [...prev.photos, e.target!.result as string] }));
          }
        };
        reader.readAsDataURL(file);
      }
    });

    toast.success(`${files.length} foto(s) enviada(s) ✓`);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Memórias</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Galeria e <strong>Memórias</strong>
        </h1>
        <p className="text-sm text-muted-foreground">Envie e armazene seus momentos especiais</p>
      </div>

      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-6">
        {/* Upload Area */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={e => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`p-8 md:p-12 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-primary bg-primary/10 scale-[1.01]'
              : 'border-border bg-background hover:border-primary/50 hover:bg-muted/40'
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="p-3 rounded-full bg-primary/10 text-primary text-3xl">📷</span>
            <h3 className="font-serif font-semibold text-lg text-foreground">Envie suas fotos</h3>
            <p className="text-xs text-muted-foreground">Clique para procurar ou arraste e solte aqui</p>
            <p className="text-[10px] text-muted-foreground">Aceita: JPG, PNG, GIF, WebP</p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={e => handleFiles(e.target.files)}
        />

        {/* Photo Grid */}
        {state.photos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {state.photos.map((src, idx) => (
              <div key={idx} className="group relative aspect-square rounded-2xl overflow-hidden border border-border bg-background shadow-sm">
                <img src={src} alt={`Memória ${idx + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeItem('photos', idx)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-600"
                  title="Excluir foto"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-sm text-muted-foreground">
            Nenhuma foto ainda. Envie sua primeira memória!
          </div>
        )}
      </div>
    </div>
  );
};
