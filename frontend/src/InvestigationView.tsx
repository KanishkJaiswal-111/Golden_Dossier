import React from 'react';
import { ShieldCheck, AlertTriangle, Info, Download, ChevronRight, Search, Bookmark, BookmarkCheck, FileText, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Dossier } from './types';

interface InvestigationViewProps {
  dossier: Dossier | null;
  isSaved: boolean;
  onSaveToggle: () => void;
}

export default function InvestigationView({ dossier, isSaved, onSaveToggle }: InvestigationViewProps) {
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [reportReady, setReportReady] = React.useState(false);

  const handleGenerateReport = () => {
    setIsGenerating(true);
    // Simulate report generation
    setTimeout(() => {
      setIsGenerating(false);
      setReportReady(true);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Analysis */}
      <div className="lg:col-span-8 space-y-8">
        <header className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold">
              {dossier ? `Investigating: ${dossier.id}` : 'New Investigation'}
            </div>
            <h2 className="text-5xl font-serif italic text-ink">
              {dossier ? dossier.title : 'Analyze Dossier'}
            </h2>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={onSaveToggle}
              className={`flex items-center space-x-2 px-4 py-2 border rounded-sm transition-all ${
                isSaved 
                  ? 'bg-gold/10 border-gold text-gold' 
                  : 'border-border text-ink-muted hover:border-gold/50 hover:text-gold'
              }`}
            >
              {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              <span className="text-[10px] uppercase tracking-widest font-bold">
                {isSaved ? 'Saved to Analysis' : 'Save Investigation'}
              </span>
            </button>
          </div>
        </header>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Enter claim or dossier identifier for cross-source verification..."
            className="w-full bg-surface border border-border p-4 pl-12 rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-all font-mono"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={18} />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gold text-bg px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm hover:bg-gold-muted transition-colors">
            Initiate Scrutiny
          </button>
        </div>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-serif italic text-ink">Evidence Matrix</h3>
            <div className="text-[9px] uppercase tracking-widest text-ink-muted">Comparison Level: Absolute Scrutiny</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <EvidenceCard 
              type="Primary Intel"
              date="08.24.23"
              title="The Rhine Directive: Preliminary Financial Disclosures"
              content="Detailed analysis of the offshore accounts located in the Zurich jurisdiction reveals a significant discrepancy between reported assets and the physical ledger located at Sector 4."
              footer="Document ID: RD-9987-FX"
              gradient="from-gold/20 to-transparent"
            />
            <EvidenceCard 
              type="Contradicting Intel"
              date="09.28.23"
              title="Swiss Federal Audit: External Verification Report"
              content="In direct response to the Rhine Directive, the federal auditors found no conclusive link between the Sector 4 ledgers and the offshore entities mentioned in prior reports."
              footer="Document ID: CH-FBA-2023"
              gradient="from-red-500/10 to-transparent"
              icon={<AlertTriangle size={16} className="text-red-500" />}
            />
          </div>
        </section>

        <section className="bg-surface border border-border rounded-sm overflow-hidden">
          <div className="p-6 border-b border-border bg-bg/30">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gold">
              <div className="w-2 h-2 bg-gold rounded-full animate-pulse"></div>
              <span>Intelligence Assistant • Verifying Sources...</span>
            </div>
          </div>
          <div className="p-8 space-y-6">
            <div className="space-y-4">
              <h4 className="text-2xl font-serif italic text-gold">Preliminary Dossier Analysis: Project Northstar</h4>
              <p className="text-ink-muted leading-relaxed">
                Upon cross-referencing the maritime logs from the <span className="text-gold underline underline-offset-4 cursor-pointer">Rotterdam-Oslo corridor</span> with the trading activity of Emerald Equity, a correlation coefficient of 0.89 is observed. The chronological sequence indicates that large-volume positions were established approximately 72 hours prior to the official announcement of the supply chain disruption.
              </p>
            </div>
            
            <div className="relative pt-4">
              <textarea 
                placeholder="Inquire further about the dossier..."
                className="w-full bg-bg border border-border p-4 rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-all font-mono min-h-[100px] resize-none"
              />
              <div className="absolute bottom-4 right-4 flex items-center space-x-4">
                <button className="text-ink-muted hover:text-gold transition-colors">
                  <Info size={18} />
                </button>
                <button className="bg-gold text-bg px-6 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm hover:bg-gold-muted transition-colors flex items-center space-x-2">
                  <span>Transmit Query</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Verification Metrics */}
      <div className="lg:col-span-4 space-y-8">
        <section className="bg-surface p-8 border border-border rounded-sm space-y-8">
          <h3 className="text-2xl font-serif italic text-ink">Verification Metrics</h3>
          
          <MetricGauge label="Source Reliability" value="88%" subtext="Calculated based on 47 prior verified inputs and 3 independent source cross-checks." />
          <MetricGauge label="Bias Assessment" value="Low-Neut" subtext="Algorithmic analysis of language patterns indicates minimal partisan leaning in original docs." />
          <MetricGauge label="AI Confidence Gauge" value="V. High" subtext="Neural network consensus reached on primary claim validity with 0.04% margin of error." />

          <div className="pt-8 border-t border-border space-y-4">
            <div className="bg-bg border border-border p-6 rounded-sm text-center space-y-4">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto border border-gold/20">
                <ShieldCheck className="text-gold" size={24} />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-serif text-ink">Integrity Seal Applied</h4>
                <p className="text-[9px] uppercase tracking-widest text-ink-muted">Verified by Dossier Protocol 7.2</p>
              </div>
              
              <AnimatePresence mode="wait">
                {!reportReady ? (
                  <button 
                    onClick={handleGenerateReport}
                    disabled={isGenerating}
                    className="w-full bg-surface-light border border-border py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-border transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Compiling Data...</span>
                      </>
                    ) : (
                      <>
                        <FileText size={14} />
                        <span>Generate Intelligence Report</span>
                      </>
                    )}
                  </button>
                ) : (
                  <motion.button 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full bg-gold text-bg py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-gold-muted transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download size={14} />
                    <span>Download Full Dossier Report</span>
                  </motion.button>
                )}
              </AnimatePresence>
              
              <button className="w-full text-[9px] uppercase tracking-widest text-ink-muted hover:text-gold transition-colors">
                View Verification Certificate
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

interface EvidenceCardProps {
  type: string;
  date: string;
  title: string;
  content: string;
  footer: string;
  gradient: string;
  icon?: React.ReactNode;
}

function EvidenceCard({ type, date, title, content, footer, gradient, icon }: EvidenceCardProps) {
  return (
    <div className={`bg-surface border border-border p-6 rounded-sm relative overflow-hidden group hover:border-gold/30 transition-all`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20`} />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-[9px] uppercase tracking-widest text-gold font-bold">{type} • {date}</div>
          {icon || <ShieldCheck size={16} className="text-gold" />}
        </div>
        <h4 className="text-xl font-serif text-ink leading-tight group-hover:text-gold transition-colors">{title}</h4>
        <p className="text-ink-muted text-sm leading-relaxed">{content}</p>
        <div className="pt-4 flex items-center justify-between border-t border-border/50">
          <span className="text-[9px] font-mono text-ink-muted uppercase tracking-widest">{footer}</span>
          <button className="text-[9px] font-bold uppercase tracking-widest text-gold hover:text-gold-muted transition-colors">Full Archive</button>
        </div>
      </div>
    </div>
  );
}

interface MetricGaugeProps {
  label: string;
  value: string | number;
  subtext?: string;
}

function MetricGauge({ label, value, subtext }: MetricGaugeProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-widest text-ink-muted font-bold">{label}</span>
        <span className="text-2xl font-serif italic text-gold">{value}</span>
      </div>
      <div className="w-full h-[1px] bg-border relative">
        <div className="absolute top-0 left-0 h-full bg-gold w-3/4" />
      </div>
      <p className="text-[10px] text-ink-muted leading-relaxed italic">{subtext}</p>
    </div>
  );
}
