/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { PookalamEntry, AwardPosition } from './types';
import { 
  getStoredPookalams, 
  savePookalams, 
  checkAdminAuth, 
  likePookalam,
  viewPookalam,
  designatePosition, 
  resetToDefaults 
} from './utils/storage';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WinnersPodium } from './components/WinnersPodium';
import { PookalamCard } from './components/PookalamCard';
import { PookalamModal } from './components/PookalamModal';
import { AdminModal } from './components/AdminModal';
import { CoreTeamBanner } from './components/CoreTeamBanner';
import { CoreTeamPage } from './components/CoreTeamPage';
import { Footer } from './components/Footer';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Trophy, 
  Code2, 
  SlidersHorizontal, 
  Plus,
  Star,
  Layers,
  Crown
} from 'lucide-react';
import { sounds } from './utils/audio';
import confetti from 'canvas-confetti';

export default function App() {
  const [pookalams, setPookalams] = useState<PookalamEntry[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [selectedPookalam, setSelectedPookalam] = useState<PookalamEntry | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [editingPookalam, setEditingPookalam] = useState<PookalamEntry | null>(null);

  // View state: 'gallery' | 'core_team'
  const [currentView, setCurrentView] = useState<'gallery' | 'core_team'>('gallery');

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [complexityFilter, setComplexityFilter] = useState<number | 'all'>('all');

  // Load pookalams from the server and check for an existing admin session on mount
  useEffect(() => {
    (async () => {
      try {
        const [loaded, adminStatus] = await Promise.all([getStoredPookalams(), checkAdminAuth()]);
        setPookalams(loaded);
        setIsAdmin(adminStatus);
      } catch (err) {
        console.error('Could not reach the server', err);
      }
    })();
  }, []);

  const navigateToCoreTeam = () => {
    setCurrentView('core_team');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToGallery = () => {
    setCurrentView('gallery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Persist to the server whenever pookalams change (admin-only on the backend).
  // Updates local state immediately so the UI feels instant, then saves in the
  // background — if the save fails (e.g. the admin session expired) we roll
  // back to what the server actually has.
  const updatePookalams = (updatedList: PookalamEntry[]) => {
    setPookalams(updatedList);
    savePookalams(updatedList).catch(async (err) => {
      console.error('Could not save changes', err);
      alert(`Could not save your changes: ${err.message}`);
      try {
        setPookalams(await getStoredPookalams());
      } catch {
        // server unreachable — leave optimistic state as-is
      }
    });
  };

  // Admin: Save (Add / Edit) Pookalam
  const handleSavePookalam = (entry: PookalamEntry) => {
    const exists = pookalams.some(p => p.id === entry.id);
    let updated: PookalamEntry[];
    if (exists) {
      updated = pookalams.map(p => p.id === entry.id ? entry : p);
    } else {
      updated = [entry, ...pookalams];
    }
    // If a position was set, synchronize positions
    if (entry.position !== 'none') {
      updated = designatePosition(updated, entry.id, entry.position);
    }
    updatePookalams(updated);
  };

  // Admin: Delete Pookalam
  const handleDeletePookalam = (id: string) => {
    const updated = pookalams.filter(p => p.id !== id);
    updatePookalams(updated);
  };

  // Admin: Designate 1st, 2nd, 3rd position
  const handleDesignatePosition = (id: string, newPosition: AwardPosition) => {
    const updated = designatePosition(pookalams, id, newPosition);
    updatePookalams(updated);
  };

  // Reset to default contest entries
  const handleResetDefaults = async () => {
    try {
      const defaults = await resetToDefaults();
      setPookalams(defaults);
    } catch (err) {
      console.error('Could not reset to defaults', err);
      alert(`Could not reset: ${err instanceof Error ? err.message : err}`);
    }
  };

  // Like interaction — public endpoint, no admin session required
  const handleLike = async (id: string) => {
    // Optimistic update so the heart animates instantly
    setPookalams(prev => prev.map(item => (item.id === id ? { ...item, likes: item.likes + 1 } : item)));
    if (selectedPookalam && selectedPookalam.id === id) {
      setSelectedPookalam({ ...selectedPookalam, likes: selectedPookalam.likes + 1 });
    }
    try {
      const updated = await likePookalam(id);
      setPookalams(updated);
      if (selectedPookalam && selectedPookalam.id === id) {
        const fresh = updated.find(p => p.id === id);
        if (fresh) setSelectedPookalam(fresh);
      }
    } catch (err) {
      console.error('Could not register like', err);
    }
  };

  // Total lines of code
  const totalLoc = useMemo(() => {
    return pookalams.reduce((acc, curr) => acc + (curr.code ? curr.code.split('\n').length : 0), 0);
  }, [pookalams]);

  // Filtered entries
  const filteredPookalams = useMemo(() => {
    return pookalams.filter(item => {
      // Search text match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        item.title.toLowerCase().includes(query) ||
        item.creator.name.toLowerCase().includes(query) ||
        item.creator.department.toLowerCase().includes(query) ||
        item.language.toLowerCase().includes(query) ||
        item.tags.some(t => t.toLowerCase().includes(query));

      if (!matchesSearch) return false;

      // Category tab filter
      if (activeFilter === 'winners') {
        return item.position === '1st' || item.position === '2nd' || item.position === '3rd' || item.position === 'jury_special';
      }
      if (activeFilter === '5star') {
        return item.codeComplexity === 5;
      }
      if (activeFilter === 'javascript' || activeFilter === 'python' || activeFilter === 'svg' || activeFilter === 'css') {
        return item.language === activeFilter;
      }

      // Star complexity filter
      if (complexityFilter !== 'all') {
        return item.codeComplexity === complexityFilter;
      }

      return true;
    });
  }, [pookalams, searchQuery, activeFilter, complexityFilter]);

  // Opening a pookalam's detail modal also counts as a "view" server-side
  const openPookalam = (p: PookalamEntry) => {
    setSelectedPookalam(p);
    viewPookalam(p.id).catch(() => {}); // best-effort, not shown in the UI yet
  };

  const scrollToGallery = () => {
    const el = document.getElementById('gallery-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9f8] text-[#121212] font-body selection:bg-[#FFD600] selection:text-black">
      
      {/* Top Header */}
      <Header
        isAdmin={isAdmin}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        pookalamCount={pookalams.length}
        currentView={currentView}
        onNavigateToCoreTeam={navigateToCoreTeam}
        onNavigateToGallery={navigateToGallery}
      />

      {/* Main Content Area */}
      {currentView === 'core_team' ? (
        <CoreTeamPage onBackToGallery={navigateToGallery} />
      ) : (
        <main className="flex-1">
          
          {/* TinkerHub Style Hero Section */}
          <HeroSection
            totalCount={pookalams.length}
            totalLoc={totalLoc}
            isAdmin={isAdmin}
            onOpenAdmin={() => setIsAdminModalOpen(true)}
            onScrollToGallery={scrollToGallery}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            {/* Winners Podium Section (01 & 02 place designated winners) */}
            <WinnersPodium
              pookalams={pookalams}
              onOpen={openPookalam}
              isAdmin={isAdmin}
              onDesignatePosition={handleDesignatePosition}
            />

            {/* Code Gallery & Curation Controls */}
            <section id="gallery-section" className="pt-10 pb-8">
              
              {/* Gallery Header & Search Bar */}
              <div className="bg-white border-3 sm:border-4 border-black neo-shadow rounded-sm p-4 sm:p-6 mb-6 sm:mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-syne font-black text-lg sm:text-2xl text-black uppercase tracking-tight">COLLEGE CODE REPOSITORY</span>
                      <span className="bg-[#FFD600] text-black border border-black px-2 sm:px-2.5 py-0.5 rounded-xs text-[11px] sm:text-xs font-mono-code font-black">
                        {filteredPookalams.length} SUBMISSIONS
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-700 font-body font-medium">
                      Click any pookalam to inspect its source code, tweak parameters in real-time, and analyze complexity rating.
                    </p>
                  </div>

                  {/* Search Bar & Filters */}
                  <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
                    <div className="relative flex-1 min-w-[180px] sm:w-64">
                      <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search title, student, branch..."
                        className="w-full pl-9 pr-3 py-2.5 sm:py-2 text-xs font-mono-code bg-white text-black border-2 border-black rounded-xs outline-none focus:ring-2 focus:ring-[#FFD600] min-h-[42px]"
                      />
                    </div>

                    {/* Complexity Stars Filter Dropdown */}
                    <select
                      value={complexityFilter}
                      onChange={(e) => setComplexityFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                      className="px-3 py-2.5 sm:py-2 text-xs font-mono-code font-black bg-white text-black border-2 border-black rounded-xs cursor-pointer focus:ring-2 focus:ring-[#FFD600] min-h-[42px]"
                    >
                      <option value="all">★ All Complexities</option>
                      <option value="5">★★★★★ 5-Star Master</option>
                      <option value="4">★★★★☆ 4-Star Advanced</option>
                      <option value="3">★★★☆☆ 3-Star Intermediate</option>
                    </select>

                    {isAdmin && (
                      <button
                        onClick={() => {
                          sounds.playClick();
                          setEditingPookalam(null);
                          setIsAdminModalOpen(true);
                        }}
                        className="w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-[#FFD600] text-black font-syne font-black text-xs uppercase rounded-xs border-2 border-black neo-shadow-xs hover:bg-yellow-400 active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[42px]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Submission</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Mobile-Friendly Quick Filter Tag Pills */}
                <div className="mt-4 pt-3 border-t-2 border-stone-200 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  <span className="text-[11px] font-mono-code font-black uppercase text-stone-500 shrink-0">
                    Filter:
                  </span>

                  {[
                    { id: 'all', label: 'All Entries' },
                    { id: 'winners', label: '🏆 Winners' },
                    { id: '5star', label: '★★★★★ 5-Star' },
                    { id: 'javascript', label: 'JavaScript' },
                    { id: 'python', label: 'Python' },
                    { id: 'svg', label: 'SVG' },
                    { id: 'css', label: 'CSS' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        sounds.playClick();
                        setActiveFilter(tab.id);
                      }}
                      className={`px-3 py-1.5 text-xs font-mono-code font-bold uppercase rounded-xs border-2 border-black whitespace-nowrap shrink-0 transition-all cursor-pointer min-h-[36px] ${
                        activeFilter === tab.id
                          ? 'bg-black text-[#FFD600] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-black hover:bg-[#FFD600]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pookalam Cards Grid */}
              {filteredPookalams.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                  {filteredPookalams.map((entry, index) => (
                    <PookalamCard
                      key={entry.id}
                      pookalam={entry}
                      index={index}
                      onOpen={openPookalam}
                      onLike={handleLike}
                      isAdmin={isAdmin}
                      onDesignatePosition={handleDesignatePosition}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white border-4 border-black neo-shadow rounded-sm p-12 text-center my-6">
                  <Code2 className="w-12 h-12 text-stone-400 mx-auto mb-3" />
                  <h4 className="font-syne font-black text-lg text-black uppercase">No Pookalams Found</h4>
                  <p className="text-xs text-stone-600 font-mono-code mt-1">
                    Try adjusting your search query or filter tags.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('all');
                      setComplexityFilter('all');
                    }}
                    className="mt-4 px-4 py-2 bg-black text-white font-mono-code font-bold text-xs uppercase rounded-xs border-2 border-black cursor-pointer"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

            </section>

            {/* Fun Mega Core Team Section at the Bottom with Animated Arrows Aiming from All Sides */}
            <CoreTeamBanner onNavigateToCoreTeam={navigateToCoreTeam} />

          </div>
        </main>
      )}

      {/* Code Inspector & Live Sandbox Modal */}
      <PookalamModal
        pookalam={selectedPookalam}
        onClose={() => setSelectedPookalam(null)}
        onLike={handleLike}
        isAdmin={isAdmin}
        onEdit={(entry) => {
          setSelectedPookalam(null);
          setEditingPookalam(entry);
          setIsAdminModalOpen(true);
        }}
      />

      {/* Admin Sole Permission Curation Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => {
          setIsAdminModalOpen(false);
          setEditingPookalam(null);
        }}
        pookalams={pookalams}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        onSavePookalam={handleSavePookalam}
        onDeletePookalam={handleDeletePookalam}
        onDesignatePosition={handleDesignatePosition}
        onResetDefaults={handleResetDefaults}
        editingPookalam={editingPookalam}
        setEditingPookalam={setEditingPookalam}
      />

      {/* TinkerHub Aesthetic Footer */}
      <Footer
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        isAdmin={isAdmin}
        onNavigateToCoreTeam={navigateToCoreTeam}
      />

    </div>
  );
}

