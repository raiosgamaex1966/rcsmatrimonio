import { useWedding } from '@/contexts/WeddingContext';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { NotificationsDrawer } from '@/components/NotificationsDrawer';
import { AddItemModal } from '@/components/AddItemModal';
import { Plus } from 'lucide-react';

import { DashboardView } from '@/components/views/DashboardView';
import { CoupleView } from '@/components/views/CoupleView';
import { BudgetView } from '@/components/views/BudgetView';
import { ChecklistView } from '@/components/views/ChecklistView';
import { TimelineView } from '@/components/views/TimelineView';
import { GuestsView } from '@/components/views/GuestsView';
import { SeatingView } from '@/components/views/SeatingView';
import { VenueView } from '@/components/views/VenueView';
import { VendorsView } from '@/components/views/VendorsView';
import { DecorView } from '@/components/views/DecorView';
import { OutfitsView } from '@/components/views/OutfitsView';
import { BeautyView } from '@/components/views/BeautyView';
import { CateringView } from '@/components/views/CateringView';
import { HoneymoonView } from '@/components/views/HoneymoonView';
import { GalleryView } from '@/components/views/GalleryView';
import { AnalyticsView } from '@/components/views/AnalyticsView';
import { NotesView } from '@/components/views/NotesView';
import { SettingsView } from '@/components/views/SettingsView';

export default function Home() {
  const { activeTab, openModal } = useWedding();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'couple':
        return <CoupleView />;
      case 'budget':
        return <BudgetView />;
      case 'checklist':
        return <ChecklistView />;
      case 'timeline':
        return <TimelineView />;
      case 'guests':
        return <GuestsView />;
      case 'seating':
        return <SeatingView />;
      case 'venue':
        return <VenueView />;
      case 'vendors':
        return <VendorsView />;
      case 'decor':
        return <DecorView />;
      case 'outfits':
        return <OutfitsView />;
      case 'beauty':
        return <BeautyView />;
      case 'catering':
        return <CateringView />;
      case 'honeymoon':
        return <HoneymoonView />;
      case 'gallery':
        return <GalleryView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'notes':
        return <NotesView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Topbar />

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto animate-in fade-in duration-300">
          {renderActiveView()}
        </main>
      </div>

      <NotificationsDrawer />
      <AddItemModal />

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => openModal('addGeneric')}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center text-2xl shadow-lg hover:scale-110 active:scale-95 transition-all z-40"
        title="Adicionar Item"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}