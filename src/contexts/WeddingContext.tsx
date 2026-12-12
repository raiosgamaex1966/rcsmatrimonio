import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '@/contexts/AuthContext';

export type RSVPStatus = 'yes' | 'no' | 'pending';
export type VendorStatus = 'booked' | 'pending' | 'searching';
export type OutfitStatus = 'confirmed' | 'pending' | 'fitting';

export interface TaskItem {
  id: string;
  label: string;
  done: boolean;
  priority?: 'high' | 'med' | 'low';
  due?: string;
}

export interface VendorItem {
  id: string;
  icon: string;
  name: string;
  type: string;
  price: string;
  status: VendorStatus;
  rating: string;
  contact: string;
}

export interface BudgetCategory {
  id: string;
  icon: string;
  cat: string;
  sub: string;
  spent: number;
  total: number;
}

export interface PaymentItem {
  id: string;
  icon: string;
  name: string;
  due: string;
  amount: string;
  paid: boolean;
}

export interface GuestItem {
  id: string;
  init: string;
  name: string;
  detail: string;
  rsvp: RSVPStatus;
}

export interface SeatTable {
  id: string;
  name: string;
  cap: number;
  filled: number;
  theme: string;
}

export interface OutfitItem {
  id: string;
  icon: string;
  name: string;
  detail: string;
  status: OutfitStatus;
}

export interface MenuItem {
  id: string;
  course: string;
  dish: string;
  diet: string;
}

export interface TimelineItem {
  id: string;
  time: string;
  icon: string;
  title: string;
  desc: string;
}

export interface NoteItem {
  id: string;
  text: string;
  author: string;
}

export interface VenueInfo {
  name: string;
  address: string;
  ceremonyTime: string;
  receptionTime: string;
  contact: string;
  depositPaid: number;
  remainingBalance: number;
}

export interface HoneymoonInfo {
  destination: string;
  startDate: string;
  duration: string;
  budget: number;
}

export interface UserPreferences {
  emailNotif: boolean;
  smsReminders: boolean;
  weeklySummary: boolean;
  expirationAlerts: boolean;
}

export interface HoneymoonPackage {
  id: string;
  title: string;
  description: string;
  price: number;
  image_url: string;
  url: string;
}

export interface WeddingState {
  bride: string;
  groom: string;
  weddingDate: string;
  engagementDate: string;
  venue: string;
  budget: number;
  weddingTheme: string;
  loveStory: string;
  colorPalette: string[];
  importantDates: TaskItem[];
  tasks: TaskItem[];
  brideChecklist: TaskItem[];
  groomChecklist: TaskItem[];
  preTasks: TaskItem[];
  weeklyTasks: TaskItem[];
  finalWeekTasks: TaskItem[];
  dayTasks: TaskItem[];
  emergencyItems: TaskItem[];
  vendors: VendorItem[];
  budgetCats: BudgetCategory[];
  payments: PaymentItem[];
  guests: GuestItem[];
  seatTables: SeatTable[];
  venueInfo: VenueInfo;
  venueChecklist: TaskItem[];
  outfits: OutfitItem[];
  fittings: TaskItem[];
  accessories: TaskItem[];
  skincare: TaskItem[];
  beauty: TaskItem[];
  fitness: TaskItem[];
  floral: TaskItem[];
  menuItems: MenuItem[];
  drinks: TaskItem[];
  honeymoon: HoneymoonInfo;
  travel: TaskItem[];
  travel2: TaskItem[];
  timeline1: TimelineItem[];
  timeline2: TimelineItem[];
  photos: string[];
  notes: NoteItem[];
  preferences: UserPreferences;
  honeymoonPackages: HoneymoonPackage[];
}

export interface HoneymoonPackage {
  id: string;
  title: string;
  description: string;
  price: number;
  image_url: string;
  url: string;
}

const defaultState: WeddingState = {
  bride: '',
  groom: '',
  weddingDate: '',
  engagementDate: '',
  venue: '',
  budget: 0,
  weddingTheme: '',
  loveStory: '',
  colorPalette: ['#9575bf', '#d1b8f0', '#c4a0d4', '#f0ebf8', '#ffffff', '#c9a96e'],
  importantDates: [],
  tasks: [],
  brideChecklist: [],
  groomChecklist: [],
  preTasks: [],
  weeklyTasks: [],
  finalWeekTasks: [],
  dayTasks: [],
  emergencyItems: [],
  vendors: [],
  budgetCats: [],
  payments: [],
  guests: [],
  seatTables: [],
  venueInfo: {
    name: '',
    address: '',
    ceremonyTime: '',
    receptionTime: '',
    contact: '',
    depositPaid: 0,
    remainingBalance: 0
  },
  venueChecklist: [],
  outfits: [],
  fittings: [],
  accessories: [],
  skincare: [],
  beauty: [],
  fitness: [],
  floral: [],
  menuItems: [],
  drinks: [],
  honeymoon: {
    destination: '',
    startDate: '',
    duration: '',
    budget: 0
  },
  travel: [],
  travel2: [],
  timeline1: [],
  timeline2: [],
  photos: [],
  notes: [],
  preferences: {
    emailNotif: true,
    smsReminders: true,
    weeklySummary: false,
    expirationAlerts: true
  },
  honeymoonPackages: [],
};

const DEMO_STORAGE_KEY = 'rcs_matrimonio_demo_state';

const demoState: WeddingState = {
  ...defaultState,
  bride: 'Rafaela',
  groom: 'Carlos',
  weddingDate: '2027-06-12',
  engagementDate: '2025-12-20',
  venue: 'Espaço Jardim das Flores',
  budget: 85000,
  weddingTheme: 'Jardim Romântico Contemporâneo',
  loveStory: 'Nos conhecemos em uma tarde chuvosa de outono em São Paulo e, desde o primeiro café, soubemos que queríamos construir uma vida juntos.',
  colorPalette: ['#9575bf', '#d1b8f0', '#c4a0d4', '#f0ebf8', '#ffffff', '#c9a96e'],
  importantDates: [
    { id: 'imp-1', label: 'Assinatura no Cartório', done: false, priority: 'high', due: '2027-05-20' },
    { id: 'imp-2', label: 'Degustação Final do Buffet', done: true, priority: 'med', due: '2027-03-15' },
    { id: 'imp-3', label: 'Ensaio Pré-Wedding', done: false, priority: 'med', due: '2027-04-10' },
  ],
  tasks: [
    { id: 't-1', label: 'Definir lista final de convidados', done: true, priority: 'high', due: '2027-01-30' },
    { id: 't-2', label: 'Contratar fotógrafo e filmagem', done: true, priority: 'high', due: '2027-02-15' },
    { id: 't-3', label: 'Escolher convites e papelaria', done: false, priority: 'med', due: '2027-03-10' },
    { id: 't-4', label: 'Confirmar repertório musical da cerimônia', done: false, priority: 'low', due: '2027-04-20' },
  ],
  brideChecklist: [
    { id: 'bc-1', label: 'Primeira prova do vestido', done: true, priority: 'high' },
    { id: 'bc-2', label: 'Teste de cabelo e maquiagem', done: false, priority: 'high' },
    { id: 'bc-3', label: 'Escolher sapato e acessórios', done: false, priority: 'med' },
  ],
  groomChecklist: [
    { id: 'gc-1', label: 'Ajuste do terno sob medida', done: true, priority: 'high' },
    { id: 'gc-2', label: 'Escolher gravata e abotoaduras', done: false, priority: 'med' },
  ],
  preTasks: [
    { id: 'pt-1', label: 'Enviar Save the Date digital', done: true },
    { id: 'pt-2', label: 'Reservar hotel para noite de núpcias', done: false },
  ],
  weeklyTasks: [
    { id: 'wt-1', label: 'Revisar confirmações de RSVP', done: false },
  ],
  finalWeekTasks: [
    { id: 'fw-1', label: 'Alinhar cronograma com cerimonialista', done: false },
    { id: 'fw-2', label: 'Separar alianças e documentos', done: false },
  ],
  dayTasks: [
    { id: 'dt-1', label: 'Café da manhã tranquilo', done: false },
    { id: 'dt-2', label: 'Chegada dos padrinhos às 15h', done: false },
  ],
  emergencyItems: [
    { id: 'em-1', label: 'Kit costura e alfinetes', done: true },
    { id: 'em-2', label: 'Analgésicos e band-aids', done: true },
  ],
  vendors: [
    { id: 'v-1', icon: '🏛️', name: 'Espaço Jardim das Flores', type: 'Local & Cerimônia', price: 'R$ 24.000', status: 'booked', rating: '4.9', contact: '(11) 99999-1111' },
    { id: 'v-2', icon: '🍽️', name: 'Buffet Sabor & Arte', type: 'Gastronomia', price: 'R$ 22.500', status: 'booked', rating: '4.8', contact: '(11) 98888-2222' },
    { id: 'v-3', icon: '📸', name: 'Estúdio Luz Eterna', type: 'Foto & Vídeo', price: 'R$ 9.800', status: 'booked', rating: '5.0', contact: '(11) 97777-3333' },
    { id: 'v-4', icon: '💐', name: 'Atelier Flora Bela', type: 'Decoração & Buquê', price: 'R$ 11.200', status: 'pending', rating: '4.7', contact: '(11) 96666-4444' },
  ],
  budgetCats: [
    { id: 'b-1', icon: '🏛️', cat: 'Espaço e Estrutura', sub: 'Locação, gerador e segurança', spent: 18000, total: 24000 },
    { id: 'b-2', icon: '🍽️', cat: 'Buffet e Bebidas', sub: 'Jantar completo e open bar', spent: 12000, total: 26000 },
    { id: 'b-3', icon: '📸', cat: 'Foto e Filmagem', sub: 'Cobertura integral e álbum', spent: 4900, total: 9800 },
    { id: 'b-4', icon: '💐', cat: 'Decoração e Flores', sub: 'Cerimônia e recepção', spent: 3500, total: 12000 },
  ],
  payments: [
    { id: 'p-1', icon: '🏛️', name: 'Sinal do Espaço', due: '10/01/2027', amount: 'R$ 12.000', paid: true },
    { id: 'p-2', icon: '🍽️', name: 'Parcela 1 Buffet', due: '15/02/2027', amount: 'R$ 7.500', paid: true },
    { id: 'p-3', icon: '📸', name: 'Entrada Fotografia', due: '20/03/2027', amount: 'R$ 4.900', paid: false },
    { id: 'p-4', icon: '💐', name: 'Reserva Decoração', due: '05/04/2027', amount: 'R$ 3.500', paid: false },
  ],
  guests: [
    { id: 'g-1', init: 'MS', name: 'Mariana Silva', detail: 'Madrinha • Mesa 01', rsvp: 'yes' },
    { id: 'g-2', init: 'LP', name: 'Lucas Pereira', detail: 'Padrinho • Mesa 01', rsvp: 'yes' },
    { id: 'g-3', init: 'AC', name: 'Ana Costa', detail: 'Família da Noiva • Mesa 02', rsvp: 'yes' },
    { id: 'g-4', init: 'RO', name: 'Rafael Oliveira', detail: 'Amigo do Noivo • Mesa 03', rsvp: 'pending' },
    { id: 'g-5', init: 'JS', name: 'Juliana Santos', detail: 'Colega de Trabalho • Mesa 04', rsvp: 'no' },
  ],
  seatTables: [
    { id: 'st-1', name: 'Mesa 01 — Padrinhos', cap: 8, filled: 8, theme: 'Lavanda' },
    { id: 'st-2', name: 'Mesa 02 — Família Noiva', cap: 10, filled: 9, theme: 'Rosé' },
    { id: 'st-3', name: 'Mesa 03 — Família Noivo', cap: 10, filled: 8, theme: 'Lavanda' },
    { id: 'st-4', name: 'Mesa 04 — Amigos', cap: 8, filled: 6, theme: 'Dourado' },
  ],
  venueInfo: {
    name: 'Espaço Jardim das Flores',
    address: 'Av. das Palmeiras, 1450 — Jardim Botânico, São Paulo - SP',
    ceremonyTime: '16:30',
    receptionTime: '18:00',
    contact: 'Camila (Coordenadora) • (11) 99999-1111',
    depositPaid: 12000,
    remainingBalance: 12000,
  },
  venueChecklist: [
    { id: 'vc-1', label: 'Confirmar layout das mesas com o salão', done: true },
    { id: 'vc-2', label: 'Verificar ponto de energia para banda/DJ', done: false },
  ],
  outfits: [
    { id: 'o-1', icon: '👰', name: 'Vestido da Noiva', detail: 'Modelo sereia renda francesa', status: 'fitting' },
    { id: 'o-2', icon: '🤵', name: 'Terno do Noivo', detail: 'Corte slim azul marinho', status: 'confirmed' },
  ],
  fittings: [
    { id: 'f-1', label: '1ª Prova de medidas', done: true },
    { id: 'f-2', label: 'Prova final com véu e sapato', done: false },
  ],
  accessories: [
    { id: 'ac-1', label: 'Alianças de ouro 18k gravadas', done: true },
    { id: 'ac-2', label: 'Brincos de pérola', done: false },
  ],
  skincare: [
    { id: 'sk-1', label: 'Limpeza de pele mensal', done: true },
  ],
  beauty: [
    { id: 'be-1', label: 'Dia da Noiva reservado', done: true },
  ],
  fitness: [
    { id: 'fi-1', label: 'Treino funcional 3x na semana', done: false },
  ],
  floral: [
    { id: 'fl-1', label: 'Buquê de peônias e rosas brancas', done: true },
    { id: 'fl-2', label: 'Arco floral para o altar', done: false },
  ],
  menuItems: [
    { id: 'm-1', course: 'Entrada', dish: 'Bruschetta de tomate confit com manjericão', diet: 'Vegetariano' },
    { id: 'm-2', course: 'Prato Principal', dish: 'Filé mignon ao molho madeira com risoto de parmesão', diet: 'Clássico' },
    { id: 'm-3', course: 'Sobremesa', dish: 'Torta mousse de chocolate belga com frutas vermelhas', diet: 'Doce' },
  ],
  drinks: [
    { id: 'dr-1', label: 'Espumante Brut para o brinde', done: true },
    { id: 'dr-2', label: 'Bar de drinks autorais (Gin Tônica e Aperol)', done: false },
  ],
  honeymoon: {
    destination: 'Gramado & Serra Gaúcha',
    startDate: '2027-06-14',
    duration: '7 dias',
    budget: 12000,
  },
  travel: [
    { id: 'tr-1', label: 'Emitir passagens aéreas', done: true },
    { id: 'tr-2', label: 'Reservar chalé com lareira', done: true },
  ],
  travel2: [
    { id: 'tr2-1', label: 'Roteiro de vinícolas em Bento Gonçalves', done: false },
  ],
  timeline1: [
    { id: 'tl1-1', time: '15:30', icon: '📸', title: 'Making Of dos Noivos', desc: 'Fotos de preparação com padrinhos e família' },
    { id: 'tl1-2', time: '16:30', icon: '💍', title: 'Início da Cerimônia', desc: 'Entrada do cortejo e troca de votos' },
  ],
  timeline2: [
    { id: 'tl2-1', time: '18:00', icon: '🥂', title: 'Coquetel de Boas-Vindas', desc: 'Recepção dos convidados no jardim' },
    { id: 'tl2-2', time: '20:00', icon: '🍽️', title: 'Jantar & Brinde', desc: 'Abertura do buffet e discurso dos noivos' },
    { id: 'tl2-3', time: '21:30', icon: '🎶', title: 'Abertura da Pista', desc: 'Primeira dança do casal e festa' },
  ],
  photos: [],
  notes: [
    { id: 'n-1', text: 'Lembrar de confirmar a música de entrada dos padrinhos com o violinista.', author: 'Rafaela' },
    { id: 'n-2', text: 'Fechar a lista de bebidas extras até o final do mês.', author: 'Carlos' },
  ],
  preferences: {
    emailNotif: true,
    smsReminders: true,
    weeklySummary: false,
    expirationAlerts: true,
  },
  honeymoonPackages: [],
};

function loadDemoState(): WeddingState {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      return { ...demoState, ...JSON.parse(raw) };
    }
  } catch (err) {
    console.warn('Erro ao ler estado demonstrativo:', err);
  }
  return demoState;
}

function saveDemoState(next: WeddingState) {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
  } catch (err) {
    console.warn('Erro ao salvar estado demonstrativo:', err);
  }
}

export type ThemeType = 'lavender' | 'blush' | 'dark' | 'white';

interface WeddingContextType {
  state: WeddingState;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  notifOpen: boolean;
  setNotifOpen: (open: boolean) => void;
  modalOpen: boolean;
  modalType: string | null;
  openModal: (type?: string) => void;
  closeModal: () => void;
  updateState: (updater: (prev: WeddingState) => WeddingState) => void;
  toggleTask: (collectionKey: keyof WeddingState, indexOrId: number | string) => void;
  removeItem: (collectionKey: keyof WeddingState, indexOrId: number | string) => void;
  addItem: (collectionKey: keyof WeddingState, item: unknown) => void;
  togglePayment: (index: number) => void;
  exportData: () => void;
  importData: (jsonString: string) => boolean;
  resetData: () => void;
  scrapeCvcPromotions: () => Promise<HoneymoonPackage[]>;
  saveHoneymoonPackage: (pkg: Omit<HoneymoonPackage, 'id'>) => Promise<void>;
  removeHoneymoonPackage: (id: string) => Promise<void>;
}

const WeddingContext = createContext<WeddingContextType | undefined>(undefined);

const applyThemeToDom = (t: ThemeType) => {
  const root = document.documentElement;
  root.setAttribute('data-theme', t);
  if (t === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

export const WeddingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [state, setState] = useState<WeddingState>(defaultState);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [theme, setThemeState] = useState<ThemeType>(() => {
    const saved = localStorage.getItem('wedding_app_theme') as ThemeType;
    const validThemes: ThemeType[] = ['lavender', 'blush', 'dark', 'white'];
    const initialTheme = validThemes.includes(saved) ? saved : 'lavender';
    applyThemeToDom(initialTheme);
    return initialTheme;
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [notifOpen, setNotifOpen] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalType, setModalType] = useState<string | null>(null);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setState(loadDemoState());
      return;
    }
    if (user?.id) {
      fetchData();
    } else {
      setState(defaultState);
    }
  }, [user?.id]);

  const fetchData = async () => {
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user?.user) return;

      const [
        { data: details },
        { data: tasks },
        { data: vendors },
        { data: budgetCats },
        { data: payments },
        { data: guests },
        { data: seatTables },
        { data: outfits },
        { data: menuItems },
        { data: timelineItems },
        { data: notes },
        { data: packagesData }
      ] = await Promise.all([
        supabase.from('wedding_details').select('*').maybeSingle(),
        supabase.from('tasks').select('*'),
        supabase.from('vendors').select('*'),
        supabase.from('budget_categories').select('*'),
        supabase.from('payments').select('*'),
        supabase.from('guests').select('*'),
        supabase.from('seat_tables').select('*'),
        supabase.from('outfits').select('*'),
        supabase.from('menu_items').select('*'),
        supabase.from('timeline_items').select('*'),
        supabase.from('notes').select('*'),
        supabase.from('honeymoon_packages' as any).select('*')
      ]);

      const newState = { ...defaultState };

      if (details) {
        newState.bride = details.bride || '';
        newState.groom = details.groom || '';
        newState.weddingDate = details.wedding_date || '';
        newState.engagementDate = details.engagement_date || '';
        newState.venue = details.venue || '';
        newState.budget = Number(details.budget) || 0;
        newState.weddingTheme = details.wedding_theme || '';
        newState.loveStory = details.love_story || '';
        newState.colorPalette = (details as any).color_palette || defaultState.colorPalette;
        newState.venueInfo = (details.venue_info as any) || newState.venueInfo;
        newState.honeymoon = (details.honeymoon as any) || newState.honeymoon;
        newState.preferences = (details.preferences as any) || newState.preferences;
        newState.photos = (details.photos as any) || [];
      }

      if (tasks) {
        const byCategory = (cat: string) => tasks.filter(t => t.category === cat).map(t => ({ id: t.id, label: t.label, done: t.done, priority: t.priority as any, due: t.due as string }));
        newState.importantDates = byCategory('importantDates');
        newState.tasks = byCategory('tasks');
        newState.brideChecklist = byCategory('brideChecklist');
        newState.groomChecklist = byCategory('groomChecklist');
        newState.preTasks = byCategory('preTasks');
        newState.weeklyTasks = byCategory('weeklyTasks');
        newState.finalWeekTasks = byCategory('finalWeekTasks');
        newState.dayTasks = byCategory('dayTasks');
        newState.emergencyItems = byCategory('emergencyItems');
        newState.venueChecklist = byCategory('venueChecklist');
        newState.fittings = byCategory('fittings');
        newState.accessories = byCategory('accessories');
        newState.skincare = byCategory('skincare');
        newState.beauty = byCategory('beauty');
        newState.fitness = byCategory('fitness');
        newState.floral = byCategory('floral');
        newState.drinks = byCategory('drinks');
        newState.travel = byCategory('travel');
        newState.travel2 = byCategory('travel2');
      }

      if (vendors) newState.vendors = vendors.map(v => ({ id: v.id, icon: v.icon, name: v.name, type: v.type, price: v.price, status: v.status as any, rating: v.rating, contact: v.contact }));
      if (budgetCats) newState.budgetCats = budgetCats.map(b => ({ id: b.id, icon: b.icon, cat: b.cat, sub: b.sub, spent: Number(b.spent), total: Number(b.total) }));
      if (payments) newState.payments = payments.map(p => ({ id: p.id, icon: p.icon, name: p.name, due: p.due, amount: p.amount, paid: p.paid }));
      if (guests) newState.guests = guests.map(g => ({ id: g.id, init: g.init, name: g.name, detail: g.detail, rsvp: g.rsvp as any }));
      if (seatTables) newState.seatTables = seatTables.map(s => ({ id: s.id, name: s.name, cap: s.cap, filled: s.filled, theme: s.theme }));
      if (outfits) newState.outfits = outfits.map(o => ({ id: o.id, icon: o.icon, name: o.name, detail: o.detail, status: o.status as any }));
      if (menuItems) newState.menuItems = menuItems.map(m => ({ id: m.id, course: m.course, dish: m.dish, diet: m.diet }));
      if (notes) newState.notes = notes.map(n => ({ id: n.id, text: n.text, author: n.author }));
      if (packagesData) newState.honeymoonPackages = packagesData.map((p: any) => ({ id: p.id, title: p.title, description: p.description || '', price: Number(p.price), image_url: p.image_url || '', url: p.url || '' }));

      if (timelineItems) {
        const byCategoryT = (cat: string) => timelineItems.filter(t => t.category === cat).map(t => ({ id: t.id, time: t.time, icon: t.icon, title: t.title, desc: t.desc }));
        newState.timeline1 = byCategoryT('timeline1');
        newState.timeline2 = byCategoryT('timeline2');
      }

      setState(newState);
    } catch (err) {
      console.error(err);
    }
  };

  const setTheme = (t: ThemeType) => {
    setThemeState(t);
    localStorage.setItem('wedding_app_theme', t);
    applyThemeToDom(t);
    const labels: Record<ThemeType, string> = {
      lavender: 'Sonho Lavanda',
      blush: 'Romântico Rosé',
      dark: 'Noite Elegante',
      white: 'Branco Clássico',
    };
    toast.success(`Tema "${labels[t]}" ativado`);
  };

  const openModal = (type: string = 'addGeneric') => {
    setModalType(type);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType(null);
  };

  const updateState = async (updater: (prev: WeddingState) => WeddingState) => {
    const next = updater(state);
    setState(next);

    if (!isSupabaseConfigured) {
      saveDemoState(next);
      return;
    }
    
    // Save singular details to supabase
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user?.user) return;
      
      const details = {
        bride: next.bride,
        groom: next.groom,
        wedding_date: next.weddingDate,
        engagement_date: next.engagementDate,
        venue: next.venue,
        budget: next.budget,
        wedding_theme: next.weddingTheme,
        love_story: next.loveStory,
        color_palette: next.colorPalette as any,
        venue_info: next.venueInfo as any,
        honeymoon: next.honeymoon as any,
        preferences: next.preferences as any,
        photos: next.photos as any
      };
      
      const { data: tenantId } = await supabase.rpc('get_user_tenant', { _user_id: user.user.id });
      const { error } = await supabase.from('wedding_details').update(details).eq('tenant_id', tenantId || '');
      if (error) {
        // If no row exists, try inserting or handle upsert logic
        await supabase.from('wedding_details').upsert({ tenant_id: tenantId || '', ...details });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleTask = async (collectionKey: keyof WeddingState, indexOrId: number | string) => {
    const collection = state[collectionKey];
    if (!Array.isArray(collection)) return;
    
    let targetId = typeof indexOrId === 'string' ? indexOrId : '';
    let targetItem = null;
    
    const next = [...collection];
    if (typeof indexOrId === 'number') {
      if (next[indexOrId] && typeof next[indexOrId] === 'object') {
        const item = { ...(next[indexOrId] as unknown as Record<string, unknown>) } as unknown as TaskItem;
        item.done = !item.done;
        next[indexOrId] = item;
        targetId = item.id;
        targetItem = item;
      }
    } else {
      const idx = next.findIndex((x: unknown) => (x as { id: string }).id === indexOrId);
      if (idx !== -1) {
        const item = { ...(next[idx] as unknown as Record<string, unknown>) } as unknown as TaskItem;
        item.done = !item.done;
        next[idx] = item;
        targetId = item.id;
        targetItem = item;
      }
    }
    
    const nextState = { ...state, [collectionKey]: next };
    setState(nextState);

    if (!isSupabaseConfigured) {
      saveDemoState(nextState);
      return;
    }
    
    if (targetItem && targetId) {
      const { error } = await supabase.from('tasks').update({ done: targetItem.done }).eq('id', targetId);
      if (error) {
         console.error("Supabase update error:", error);
         toast.error('Erro ao atualizar no banco de dados.');
      }
    }
  };

  const getTableName = (key: string): string => {
    switch(key) {
      case 'vendors': return 'vendors';
      case 'budgetCats': return 'budget_categories';
      case 'payments': return 'payments';
      case 'guests': return 'guests';
      case 'seatTables': return 'seat_tables';
      case 'outfits': return 'outfits';
      case 'menuItems': return 'menu_items';
      case 'timeline1':
      case 'timeline2': return 'timeline_items';
      case 'notes': return 'notes';
      default: return 'tasks';
    }
  };

  const removeItem = async (collectionKey: keyof WeddingState, indexOrId: number | string) => {
    const collection = state[collectionKey];
    if (!Array.isArray(collection)) return;
    
    let targetId = '';
    let next: unknown[];
    if (typeof indexOrId === 'number') {
      targetId = (collection[indexOrId] as any)?.id;
      next = collection.filter((_, idx) => idx !== indexOrId);
    } else {
      targetId = indexOrId;
      next = collection.filter((x: unknown) => (x as { id: string }).id !== indexOrId);
    }
    
    const nextState = { ...state, [collectionKey]: next };
    setState(nextState);
    toast.success('Item removido ✓');

    if (!isSupabaseConfigured) {
      saveDemoState(nextState);
      return;
    }
    
    if (targetId) {
      const { error } = await supabase.from(getTableName(collectionKey as string) as any).delete().eq('id', targetId);
      if (error) {
         console.error("Supabase delete error:", error);
         toast.error('Erro ao remover no banco de dados.');
      }
    }
  };

  const addItem = async (collectionKey: keyof WeddingState, item: unknown) => {
    const collection = state[collectionKey];
    if (!Array.isArray(collection)) return;

    const itemObj = (typeof item === 'object' && item !== null ? item : {}) as Record<string, unknown>;
    const tempId = String(Date.now());
    const newItem = { id: tempId, ...itemObj };

    if (!isSupabaseConfigured) {
      const nextState = { ...state, [collectionKey]: [...collection, newItem] };
      setState(nextState);
      saveDemoState(nextState);
      toast.success('Item adicionado ✓');
      return;
    }
    
    const { data: user } = await supabase.auth.getUser();
    if (!user?.user) {
      toast.error('Sessão expirada ou usuário não logado. Por favor, faça login.');
      return;
    }
    const tenant_id = (await supabase.rpc('get_user_tenant', { _user_id: user.user.id })).data;
    
    setState({ ...state, [collectionKey]: [...collection, newItem] });
    toast.success('Item adicionado ✓');
    
    const table = getTableName(collectionKey as string);
    let payload: any = { tenant_id, ...itemObj };
    if (table === 'tasks') {
       payload = { tenant_id, category: collectionKey, label: itemObj.label, done: !!itemObj.done, priority: itemObj.priority || null, due: itemObj.due || null };
    } else if (table === 'timeline_items') {
       payload = { tenant_id, category: collectionKey, time: itemObj.time, icon: itemObj.icon, title: itemObj.title, desc: itemObj.desc };
    } else if (table === 'budget_categories') {
       payload = { tenant_id, icon: itemObj.icon, cat: itemObj.cat, sub: itemObj.sub, spent: Number(itemObj.spent)||0, total: Number(itemObj.total)||0 };
    } else if (table === 'seat_tables') {
       payload = { tenant_id, name: itemObj.name, cap: Number(itemObj.cap)||0, filled: Number(itemObj.filled)||0, theme: itemObj.theme };
    }
    
    const { data, error } = await supabase.from(table as any).insert([payload]).select().single();
    if (error) {
       console.error("Supabase insert error:", error);
       toast.error('Erro ao salvar no banco de dados. Verifique o console.');
    }
    if (data && !error) {
       // Update with real ID
       setState(prev => {
         const col = prev[collectionKey] as any[];
         return { ...prev, [collectionKey]: col.map(c => c.id === tempId ? { ...c, id: (data as any).id } : c) };
       });
    }
  };

  const togglePayment = async (index: number) => {
    const nextPayments = [...state.payments];
    if (nextPayments[index]) {
      const item = { ...nextPayments[index] };
      item.paid = !item.paid;
      nextPayments[index] = item;
      const nextState = { ...state, payments: nextPayments };
      setState(nextState);
      toast.success(item.paid ? 'Marcado como Pago ✓' : 'Marcado como Pendente');

      if (!isSupabaseConfigured) {
        saveDemoState(nextState);
        return;
      }
      
      await supabase.from('payments').update({ paid: item.paid }).eq('id', item.id);
    }
  };


  const scrapeCvcPromotions = async (): Promise<HoneymoonPackage[]> => {
    if (!isSupabaseConfigured) {
      toast.info('Busca de promoções indisponível no modo demonstrativo.');
      return [];
    }
    try {
      const { data, error } = await supabase.functions.invoke('scrape-cvc');
      if (error) throw error;
      return data.packages || [];
    } catch (e) {
      console.error(e);
      toast.error('Falha ao buscar promoções.');
      return [];
    }
  };
  
  const saveHoneymoonPackage = async (pkg: Omit<HoneymoonPackage, 'id'>) => {
    if (!isSupabaseConfigured) {
      const saved: HoneymoonPackage = { id: String(Date.now()), ...pkg };
      const nextState = { ...state, honeymoonPackages: [...state.honeymoonPackages, saved] };
      setState(nextState);
      saveDemoState(nextState);
      toast.success('Pacote salvo com sucesso ✓');
      return;
    }
    const { data: user } = await supabase.auth.getUser();
    if (!user?.user) {
      toast.error('Sessão expirada ou usuário não logado. Por favor, faça login.');
      return;
    }
    const tenant_id = (await supabase.rpc('get_user_tenant', { _user_id: user.user.id })).data;
    const { data, error } = await supabase.from('honeymoon_packages' as any).insert([{ tenant_id, ...pkg }]).select().single();
    
    if (error) {
      console.error(error);
      toast.error('Erro ao salvar pacote.');
    } else if (data) {
      const d = data as any;
      const saved: HoneymoonPackage = { id: d.id, title: d.title, description: d.description || '', price: Number(d.price), image_url: d.image_url || '', url: d.url || '' };
      setState(prev => ({ ...prev, honeymoonPackages: [...prev.honeymoonPackages, saved] }));
      toast.success('Pacote salvo com sucesso ✓');
    }
  };
  
  const removeHoneymoonPackage = async (id: string) => {
    if (!isSupabaseConfigured) {
      const nextState = { ...state, honeymoonPackages: state.honeymoonPackages.filter(p => p.id !== id) };
      setState(nextState);
      saveDemoState(nextState);
      toast.success('Pacote removido ✓');
      return;
    }
    const { error } = await supabase.from('honeymoon_packages' as any).delete().eq('id', id);
    if (error) {
      toast.error('Erro ao remover pacote.');
    } else {
      setState(prev => ({ ...prev, honeymoonPackages: prev.honeymoonPackages.filter(p => p.id !== id) }));
      toast.success('Pacote removido ✓');
    }
  };
  
  const exportData = () => {
    if (!isSupabaseConfigured) {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'rcs-matrimonio-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Backup exportado ✓');
      return;
    }
    toast.error('Export não suportado com Banco de Dados ativo');
  };

  const importData = (jsonString: string): boolean => {
    if (!isSupabaseConfigured) {
      try {
        const parsed = JSON.parse(jsonString);
        const nextState = { ...demoState, ...parsed };
        setState(nextState);
        saveDemoState(nextState);
        toast.success('Dados importados com sucesso ✓');
        return true;
      } catch {
        toast.error('Arquivo JSON inválido.');
        return false;
      }
    }
    toast.error('Importação não suportada com Banco de Dados ativo');
    return false;
  };

  const resetData = () => {
    if (!isSupabaseConfigured) {
      localStorage.removeItem(DEMO_STORAGE_KEY);
      setState(demoState);
      toast.success('Dados demonstrativos restaurados ✓');
      return;
    }
    toast.error('Reset não suportado com Banco de Dados ativo');
  };

  return (
    <WeddingContext.Provider
      value={{
        state,
        activeTab,
        setActiveTab,
        theme,
        setTheme,
        searchQuery,
        setSearchQuery,
        sidebarOpen,
        setSidebarOpen,
        notifOpen,
        setNotifOpen,
        modalOpen,
        modalType,
        openModal,
        closeModal,
        updateState,
        toggleTask,
        removeItem,
        addItem,
        togglePayment,
        exportData,
        importData,
        resetData,
        scrapeCvcPromotions,
        saveHoneymoonPackage,
        removeHoneymoonPackage
      }}
    >
      {children}
    </WeddingContext.Provider>
  );
};

export const useWedding = () => {
  const context = useContext(WeddingContext);
  if (!context) {
    throw new Error('useWedding must be used within a WeddingProvider');
  }
  return context;
};
