import React, { useState } from 'react';
import { useWedding, type HoneymoonPackage } from '@/contexts/WeddingContext';
import { Button } from '@/components/ui/button';
import { Plus, Check, X, Search, Heart, Trash2, ExternalLink } from 'lucide-react';
import { toast } from 'react-toastify';

export const HoneymoonView: React.FC = () => {
  const { state, openModal, toggleTask, removeItem, scrapeCvcPromotions, saveHoneymoonPackage, removeHoneymoonPackage } = useWedding();
  const [isScraping, setIsScraping] = useState(false);
  const [scrapedPackages, setScrapedPackages] = useState<HoneymoonPackage[]>([]);

  const BRL = (n: number) =>
    'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const handleScrape = async () => {
    setIsScraping(true);
    const data = await scrapeCvcPromotions();
    if (data.length > 0) {
      setScrapedPackages(data);
      toast.success(`${data.length} promoções encontradas!`);
    } else {
      toast.error('Nenhuma promoção encontrada ou acesso bloqueado.');
    }
    setIsScraping(false);
  };

  const handleSavePackage = async (pkg: HoneymoonPackage) => {
    // Check if already saved by url
    if (state.honeymoonPackages.some(p => p.url === pkg.url)) {
      toast.error('Este pacote já está nos seus favoritos.');
      return;
    }
    const { id, ...pkgWithoutId } = pkg;
    await saveHoneymoonPackage(pkgWithoutId);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-serif italic text-primary text-xl font-medium">Recém-Casados</span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Planejamento da <strong>Lua de Mel</strong>
        </h1>
        <p className="text-sm text-muted-foreground">A aventura começa</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Destino</p>
          <p className="text-2xl font-bold text-foreground font-serif">{state.honeymoon.destination || '-'}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Embarque</p>
          <p className="text-2xl font-bold text-foreground font-serif">{state.honeymoon.startDate || '-'}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Duração</p>
          <p className="text-2xl font-bold text-foreground font-serif">{state.honeymoon.duration || '-'}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Orçamento</p>
          <p className="text-2xl font-bold text-primary font-serif">{BRL(state.honeymoon.budget || 0)}</p>
        </div>
      </div>

      {/* Saved Packages */}
      <div className="space-y-4">
        <h3 className="font-serif font-semibold text-xl">Pacotes Favoritos</h3>
        {state.honeymoonPackages.length === 0 ? (
          <div className="p-8 rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center space-y-3">
            <Heart className="h-8 w-8 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Nenhum pacote salvo</p>
              <p className="text-xs text-muted-foreground">Busque promoções abaixo e favorite suas opções preferidas.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {state.honeymoonPackages.map(pkg => (
              <div key={pkg.id} className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div 
                  className="h-32 bg-muted bg-cover bg-center"
                  style={{ backgroundImage: `url(${pkg.image_url})` }}
                />
                <div className="p-4 space-y-2 flex-1 flex flex-col">
                  <h3 className="font-serif font-semibold text-sm line-clamp-2">{pkg.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">{pkg.description}</p>
                  <div className="pt-2 mt-auto flex items-end justify-between">
                    <p className="text-base font-bold font-serif text-primary">{BRL(pkg.price)}</p>
                    <div className="flex gap-2">
                      <a href={pkg.url} target="_blank" rel="noreferrer" className="p-1.5 text-muted-foreground hover:text-primary transition-colors">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button onClick={() => removeHoneymoonPackage(pkg.id)} className="p-1.5 text-muted-foreground hover:text-rose-500 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CVC Promotions Scraper Section */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif font-semibold text-lg flex items-center gap-2">
              Promoções CVC <span className="text-[10px] uppercase bg-primary/10 text-primary px-2 py-0.5 rounded-full font-sans tracking-wider">Web Scraper</span>
            </h3>
            <p className="text-xs text-muted-foreground">Busque os pacotes mais recentes em tempo real</p>
          </div>
          <Button onClick={handleScrape} disabled={isScraping} className="gap-2 bg-primary hover:bg-primary/90">
            {isScraping ? (
              <span className="animate-pulse">Buscando...</span>
            ) : (
              <><Search className="h-4 w-4" /> Buscar Promoções</>
            )}
          </Button>
        </div>

        {scrapedPackages.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
            {scrapedPackages.map((pkg, idx) => {
              const isSaved = state.honeymoonPackages.some(p => p.url === pkg.url);
              return (
                <div key={idx} className="rounded-xl border border-border overflow-hidden bg-background group relative flex flex-col">
                  <div 
                    className="h-28 bg-muted bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${pkg.image_url})` }}
                  />
                  <div className="p-3 space-y-1.5 flex-1 flex flex-col relative bg-background">
                    <h4 className="font-semibold text-xs line-clamp-2 leading-tight">{pkg.title}</h4>
                    <p className="text-[10px] text-muted-foreground line-clamp-1">{pkg.description}</p>
                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <span className="font-bold text-sm text-primary">{BRL(pkg.price)}</span>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className={`h-7 w-7 rounded-full ${isSaved ? 'text-rose-500 bg-rose-50' : 'text-muted-foreground hover:text-primary hover:bg-primary/10'}`}
                        onClick={() => handleSavePackage(pkg)}
                        disabled={isSaved}
                      >
                        <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Travel Checklists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">Checklist da Viagem</h3>
            <Button size="sm" onClick={() => openModal('addTravel')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-2">
            {state.travel.map((item, idx) => (
              <div
                key={item.id || idx}
                onClick={() => toggleTask('travel', idx)}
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
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    removeItem('travel', idx);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition-opacity"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-lg">A Providenciar</h3>
            <Button size="sm" onClick={() => openModal('addTravel2')} className="gap-1 bg-primary hover:bg-primary/90 text-xs">
              <Plus className="h-3 w-3" /> Adicionar
            </Button>
          </div>

          <div className="space-y-2">
            {state.travel2.map((item, idx) => (
              <div
                key={item.id || idx}
                onClick={() => toggleTask('travel2', idx)}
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
                    removeItem('travel2', idx);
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
