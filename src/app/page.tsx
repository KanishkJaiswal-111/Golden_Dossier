"use client";
import React from 'react';
import { Archive, LayoutDashboard, Terminal, Sun, Moon, User, Search, ChevronRight, Info, ShieldCheck, AlertTriangle, Sparkles, Bot, LogIn, ChevronLeft, Menu, Bookmark, BookmarkCheck, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Dossier, DOSSIERS } from '../lib/types';
import InvestigationView from '../components/InvestigationView';
import AIChatAssistant from '../components/AIChatAssistant';
import LoginView from '../components/LoginView';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('Dossiers');
  const [selectedDossier, setSelectedDossier] = React.useState<Dossier | null>(null);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [archivedDossierIds, setArchivedDossierIds] = React.useState<string[]>([]);
  const [savedInvestigationIds, setSavedInvestigationIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDarkMode]);

  const toggleArchiveDossier = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setArchivedDossierIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSaveInvestigation = (id: string) => {
    setSavedInvestigationIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredDossiers = React.useMemo(() => {
    if (!searchQuery.trim()) return DOSSIERS;
    const query = searchQuery.toLowerCase();
    return DOSSIERS.filter(dossier => 
      dossier.title.toLowerCase().includes(query) || 
      dossier.summary.toLowerCase().includes(query) ||
      dossier.id.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setActiveTab('Dossiers');
  };

  return (
    <div className="flex h-screen bg-bg overflow-hidden relative">
      {/* Sidebar */}
      <motion.aside 
        animate={{ width: isSidebarCollapsed ? '80px' : '256px' }}
        className="border-r border-border flex flex-col bg-surface relative z-20"
      >
        <div className="p-6 flex items-center justify-between">
          {!isSidebarCollapsed && (
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gold font-serif italic text-xl tracking-tight whitespace-nowrap"
            >
              Golden Dossier
            </motion.h1>
          )}
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2 text-ink-muted hover:text-gold transition-colors mx-auto"
          >
            {isSidebarCollapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 overflow-x-hidden">
          {!isSidebarCollapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] uppercase tracking-[0.2em] text-ink-muted mb-4 px-2 whitespace-nowrap"
            >
              Research Terminal
            </motion.div>
          )}
          <SidebarItem 
            icon={<Archive size={18} />} 
            label="Archive" 
            active={activeTab === 'Archive'} 
            onClick={() => setActiveTab('Archive')} 
            collapsed={isSidebarCollapsed}
          />
          <SidebarItem 
            icon={<LayoutDashboard size={18} />} 
            label="Saved Analysis" 
            active={activeTab === 'Saved'} 
            onClick={() => setActiveTab('Saved')} 
            collapsed={isSidebarCollapsed}
          />
          <SidebarItem 
            icon={<Terminal size={18} />} 
            label="System Logs" 
            active={activeTab === 'Logs'} 
            onClick={() => setActiveTab('Logs')} 
            collapsed={isSidebarCollapsed}
          />
        </nav>

        <div className="p-4 border-t border-border">
          <SidebarItem 
            icon={isDarkMode ? <Sun size={18} /> : <Moon size={18} />} 
            label={isDarkMode ? "Light Mode" : "Dark Mode"} 
            active={false} 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            collapsed={isSidebarCollapsed}
          />
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Nav */}
        <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-surface/50 backdrop-blur-md z-10">
          <div className="flex space-x-8">
            <TopNavItem label="Dossiers" active={activeTab === 'Dossiers'} onClick={() => setActiveTab('Dossiers')} />
            <TopNavItem label="Investigations" active={activeTab === 'Investigations'} onClick={() => setActiveTab('Investigations')} />
            <TopNavItem label="AI Assistant" active={activeTab === 'Assistant'} onClick={() => setActiveTab('Assistant')} />
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setActiveTab('Login')}
              className={`p-2 transition-colors ${activeTab === 'Login' ? 'text-gold' : 'text-ink-muted hover:text-gold'}`}
              title={isLoggedIn ? 'Profile' : 'Login / Register'}
            >
              <User size={20} />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'Login' ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="h-full flex items-center justify-center"
              >
                <LoginView onLoginSuccess={handleLoginSuccess} />
              </motion.div>
            ) : activeTab === 'Dossiers' ? (
              <motion.div 
                key="dossiers"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left Column: Feed */}
                <div className="lg:col-span-8 space-y-8">
                  <header className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-gold">
                        <div className="w-8 h-[1px] bg-gold"></div>
                        <span>Intelligence Stream</span>
                      </div>
                      <div className="relative group">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted group-focus-within:text-gold transition-colors" />
                        <input 
                          type="text" 
                          placeholder="Search dossiers / news..." 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="bg-surface border border-border pl-10 pr-4 py-2 rounded-sm text-xs focus:outline-none focus:border-gold/50 transition-all w-64 font-mono"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-4xl font-serif text-ink leading-tight">
                        Deciphering the <span className="italic text-gold">Invisible Hand</span>: <br />
                        Global Supply Anomalies.
                      </h2>
                      <p className="text-ink-muted max-w-xl leading-relaxed">
                        A curated assembly of high-fidelity investigations, cross-referenced through decentralized ledgers and expert testimony.
                      </p>
                    </div>
                  </header>

                  <div className="space-y-6">
                    {filteredDossiers.length > 0 ? (
                      filteredDossiers.map((dossier) => (
                        <DossierCard 
                          key={dossier.id} 
                          dossier={dossier} 
                          isArchived={archivedDossierIds.includes(dossier.id)}
                          onArchiveToggle={(e) => toggleArchiveDossier(e, dossier.id)}
                          onClick={() => {
                            setSelectedDossier(dossier);
                            setActiveTab('Investigations');
                          }}
                        />
                      ))
                    ) : (
                      <div className="p-12 border border-dashed border-border rounded-sm text-center space-y-4">
                        <div className="text-gold opacity-50 flex justify-center">
                          <AlertTriangle size={48} />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-lg font-serif italic text-ink">No Intelligence Found</h3>
                          <p className="text-xs text-ink-muted uppercase tracking-widest">Your search query returned zero matching dossiers.</p>
                        </div>
                        <button 
                          onClick={() => setSearchQuery('')}
                          className="text-[10px] uppercase tracking-widest text-gold hover:underline"
                        >
                          Clear Search Protocol
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Metrics */}
                <div className="lg:col-span-4 space-y-8">
                  <section className="bg-surface p-6 border border-border rounded-sm">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-gold mb-6">Source Credibility</h3>
                    <div className="space-y-4">
                      <MetricRow label="Bellingcat Logs" value="A+" color="text-green-500" />
                      <MetricRow label="Interpol Direct" value="A-" color="text-green-400" />
                      <MetricRow label="Anon Leaks 44" value="D" color="text-red-500" />
                    </div>
                  </section>

                  <section className="bg-surface p-6 border border-border rounded-sm">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-gold mb-4">Analyst Remarks</h3>
                    <div className="relative p-4 bg-bg border-l-2 border-gold italic text-ink-muted text-sm leading-relaxed">
                      "The pattern of shell company creation in the lithium sector mirrors the 2014 copper crisis. We recommend immediate focus on the Singaporean-Malaysian shipping corridor for physical asset transfers."
                      <div className="mt-4 flex items-center space-x-2 not-italic">
                        <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center text-[10px] text-bg font-bold">CE</div>
                        <span className="text-[10px] uppercase tracking-wider">Chief Editor • 2h ago</span>
                      </div>
                    </div>
                  </section>

                  <section className="bg-surface p-6 border border-border rounded-sm">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-gold mb-6">Lead Momentum</h3>
                    <div className="space-y-4">
                      <MomentumRow label="Arctic Drilling Rights" trend="up" />
                      <MomentumRow label="Vatican Ledger Discrepancy" trend="up" />
                      <MomentumRow label="Kyoto Protocol Violations" trend="neutral" />
                    </div>
                  </section>
                </div>
              </motion.div>
            ) : activeTab === 'Archive' ? (
              <motion.div 
                key="archive"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                <header className="space-y-2">
                  <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-gold">
                    <div className="w-8 h-[1px] bg-gold"></div>
                    <span>Intel Archive Repository</span>
                  </div>
                  <h2 className="text-4xl font-serif text-ink leading-tight">
                    Dossier <span className="italic text-gold">Archive</span>
                  </h2>
                  <p className="text-ink-muted leading-relaxed">
                    Long-term storage for verified intelligence and completed case files.
                  </p>
                </header>

                <div className="space-y-6">
                  {DOSSIERS.filter(d => archivedDossierIds.includes(d.id)).length > 0 ? (
                    DOSSIERS.filter(d => archivedDossierIds.includes(d.id)).map((dossier) => (
                      <DossierCard 
                        key={dossier.id} 
                        dossier={dossier} 
                        isArchived={true}
                        onArchiveToggle={(e) => toggleArchiveDossier(e, dossier.id)}
                        onClick={() => {
                          setSelectedDossier(dossier);
                          setActiveTab('Investigations');
                        }}
                      />
                    ))
                  ) : (
                    <div className="p-12 border border-dashed border-border rounded-sm text-center space-y-4">
                      <div className="text-gold opacity-30 flex justify-center">
                        <Archive size={48} />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-lg font-serif italic text-ink">Archive Empty</h3>
                        <p className="text-xs text-ink-muted uppercase tracking-widest">No dossiers have been committed to the long-term archive.</p>
                      </div>
                      <button 
                        onClick={() => setActiveTab('Dossiers')}
                        className="text-[10px] uppercase tracking-widest text-gold hover:underline"
                      >
                        Return to Intelligence Stream
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : activeTab === 'Saved' ? (
              <motion.div 
                key="saved"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                <header className="space-y-2">
                  <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-gold">
                    <div className="w-8 h-[1px] bg-gold"></div>
                    <span>Active Investigation Bookmarks</span>
                  </div>
                  <h2 className="text-4xl font-serif text-ink leading-tight">
                    Saved <span className="italic text-gold">Analysis</span>
                  </h2>
                  <p className="text-ink-muted leading-relaxed">
                    Prioritized investigations currently under active scrutiny.
                  </p>
                </header>

                <div className="space-y-6">
                  {DOSSIERS.filter(d => savedInvestigationIds.includes(d.id)).length > 0 ? (
                    DOSSIERS.filter(d => savedInvestigationIds.includes(d.id)).map((dossier) => (
                      <DossierCard 
                        key={dossier.id} 
                        dossier={dossier} 
                        isArchived={archivedDossierIds.includes(dossier.id)}
                        onArchiveToggle={(e) => toggleArchiveDossier(e, dossier.id)}
                        onClick={() => {
                          setSelectedDossier(dossier);
                          setActiveTab('Investigations');
                        }}
                      />
                    ))
                  ) : (
                    <div className="p-12 border border-dashed border-border rounded-sm text-center space-y-4">
                      <div className="text-gold opacity-30 flex justify-center">
                        <LayoutDashboard size={48} />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-lg font-serif italic text-ink">No Saved Analysis</h3>
                        <p className="text-xs text-ink-muted uppercase tracking-widest">You haven't saved any active investigations for quick access.</p>
                      </div>
                      <button 
                        onClick={() => setActiveTab('Dossiers')}
                        className="text-[10px] uppercase tracking-widest text-gold hover:underline"
                      >
                        Start an Investigation
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : activeTab === 'Investigations' ? (
              <motion.div
                key="investigations"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <InvestigationView 
                  dossier={selectedDossier} 
                  isSaved={selectedDossier ? savedInvestigationIds.includes(selectedDossier.id) : false}
                  onSaveToggle={() => selectedDossier && toggleSaveInvestigation(selectedDossier.id)}
                />
              </motion.div>
            ) : activeTab === 'Assistant' ? (
              <motion.div
                key="assistant"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full"
              >
                <AIChatAssistant />
              </motion.div>
            ) : (
              <div className="flex items-center justify-center h-full text-ink-muted italic">
                Terminal module loading...
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Assistant Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('Assistant')}
          className="absolute bottom-20 right-8 w-14 h-14 bg-gold text-bg rounded-full shadow-2xl flex items-center justify-center z-50 hover:bg-gold-muted transition-colors"
        >
          <Bot size={24} />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-bg animate-pulse"></div>
        </motion.button>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick, collapsed }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void, collapsed?: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center px-4 py-3 rounded-sm transition-all duration-200 group ${
        active ? 'bg-bg text-gold border-l-2 border-gold' : 'text-ink-muted hover:text-ink hover:bg-bg/50'
      } ${collapsed ? 'justify-center' : 'space-x-3'}`}
      title={collapsed ? label : undefined}
    >
      <span className={active ? 'text-gold' : 'text-ink-muted group-hover:text-gold transition-colors'}>{icon}</span>
      {!collapsed && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-medium tracking-wide whitespace-nowrap"
        >
          {label}
        </motion.span>
      )}
    </button>
  );
}

function TopNavItem({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`relative py-4 text-xs font-medium tracking-widest uppercase transition-colors ${
        active ? 'text-gold' : 'text-ink-muted hover:text-ink'
      }`}
    >
      {label}
      {active && (
        <motion.div 
          layoutId="topNavUnderline"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
        />
      )}
    </button>
  );
}

function DossierCard({ dossier, onClick, isArchived, onArchiveToggle }: { dossier: Dossier; onClick: () => void; isArchived: boolean; onArchiveToggle: (e: React.MouseEvent) => void; key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 0 20px rgba(212, 175, 55, 0.15)",
        borderColor: "rgba(212, 175, 55, 0.4)"
      }}
      onClick={onClick}
      className="group bg-surface border border-border p-6 rounded-sm cursor-pointer transition-all flex space-x-6 relative"
    >
      <div className="flex-1 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold border ${
              dossier.status === 'Verified' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
              dossier.status === 'Under Investigation' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
              'bg-red-500/10 text-red-500 border-red-500/20'
            }`}>
              {dossier.status}
            </span>
            <span className="text-[10px] text-ink-muted font-mono tracking-widest uppercase">Case ID: {dossier.id}</span>
          </div>
          <button 
            onClick={onArchiveToggle}
            className={`p-2 rounded-full transition-all ${isArchived ? 'text-gold bg-gold/10' : 'text-ink-muted hover:text-gold hover:bg-gold/5'}`}
            title={isArchived ? "Remove from Archive" : "Archive Dossier"}
          >
            {isArchived ? <Archive size={18} /> : <Archive size={18} className="opacity-40" />}
          </button>
        </div>

        <h3 className="text-2xl font-serif text-ink group-hover:text-gold transition-colors leading-tight">
          {dossier.title}
        </h3>

        <p className="text-ink-muted text-sm leading-relaxed line-clamp-3">
          {dossier.summary}
        </p>

        <div className="pt-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-ink-muted">Truth Score</div>
              <div className="flex items-center space-x-3">
                <div className="w-32 h-1 bg-bg rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${dossier.truthScore}%` }}
                    className={`h-full ${dossier.truthScore > 80 ? 'bg-green-500' : dossier.truthScore > 40 ? 'bg-gold' : 'bg-red-500'}`}
                  />
                </div>
                <span className="text-xs font-mono font-bold text-ink">{dossier.truthScore}%</span>
              </div>
            </div>
          </div>
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-surface-light border border-border flex items-center justify-center text-[8px] font-bold">AN</div>
            <div className="w-6 h-6 rounded-full bg-gold border border-border flex items-center justify-center text-[8px] font-bold text-bg">ED</div>
          </div>
        </div>
      </div>

      {dossier.image && (
        <div className="w-48 h-48 rounded-sm overflow-hidden border border-border grayscale hover:grayscale-0 transition-all duration-500">
          <img src={dossier.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      )}
    </motion.div>
  );
}

function MetricRow({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-ink-muted">{label}</span>
      <div className="flex items-center space-x-2">
        <div className="w-16 h-[1px] bg-border"></div>
        <span className={`text-sm font-mono font-bold ${color}`}>{value}</span>
      </div>
    </div>
  );
}

function MomentumRow({ label, trend }: { label: string, trend: 'up' | 'down' | 'neutral' }) {
  return (
    <div className="flex items-center justify-between group cursor-default">
      <span className="text-xs text-ink group-hover:text-gold transition-colors">{label}</span>
      <span className={`text-[10px] font-mono ${trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-ink-muted'}`}>
        {trend === 'up' ? 'trending_up' : trend === 'down' ? 'trending_down' : 'horizontal_rule'}
      </span>
    </div>
  );
}
