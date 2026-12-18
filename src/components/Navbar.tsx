import React from 'react';
import { Activity, Atom, Search, RotateCcw, ScanLine, Pill, PawPrint, Syringe } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'results' | 'injections' | 'records' | 'veterinary';
  onNavigateHome: () => void;
  onNavigateInjections: () => void;
  onNavigateRecords: () => void;
  onNavigateVeterinary: () => void;
  onOpenQuantumModal: () => void;
  onSelectMedicine: (medicineId: string) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigateHome,
  onNavigateInjections,
  onNavigateRecords,
  onNavigateVeterinary,
  onOpenQuantumModal,
  onOpenSearch
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <button
          id="nav-brand-logo-btn"
          onClick={onNavigateHome}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E74C3C] rounded-lg p-1 shrink-0"
          aria-label="Return to MediScan AI Home"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#E74C3C] to-[#C0392B] flex items-center justify-center text-white shadow-sm shadow-[#E74C3C]/20 transition-transform group-hover:scale-105">
            <Activity className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#E74C3C] whitespace-nowrap">
            MediScan <span className="text-slate-900 font-bold">AI</span>
          </span>
        </button>

        {/* Primary Mode Tabs */}
        <nav className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80" aria-label="Primary sections">
          <button
            id="nav-medicine-scan-tab"
            onClick={onNavigateHome}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              currentView === 'home' || currentView === 'results'
                ? 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#E74C3C] hover:bg-white'
            }`}
          >
            <Pill className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Medicine Scan</span>
            <span className="sm:hidden">Meds</span>
          </button>

          <button
            id="nav-injections-tab"
            onClick={onNavigateInjections}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              currentView === 'injections'
                ? 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#E74C3C] hover:bg-white'
            }`}
          >
            <Syringe className="w-3.5 h-3.5" />
            <span>Injections</span>
          </button>

          <button
            id="nav-patient-records-tab"
            onClick={onNavigateRecords}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              currentView === 'records'
                ? 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#E74C3C] hover:bg-white'
            }`}
          >
            <ScanLine className="w-3.5 h-3.5" />
            <span className="hidden md:inline">X-Rays & Reports</span>
            <span className="md:hidden">X-Rays</span>
          </button>

          <button
            id="nav-veterinary-tab"
            onClick={onNavigateVeterinary}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              currentView === 'veterinary'
                ? 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#E74C3C] hover:bg-white'
            }`}
          >
            <PawPrint className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Veterinary Meds</span>
            <span className="md:hidden">Vet</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Search Shortcut */}
          <button
            id="nav-quick-search-btn"
            onClick={onOpenSearch}
            className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Search verified medicines"
          >
            <Search className="w-3.5 h-3.5 text-[#E74C3C]" />
            <span className="hidden lg:inline font-semibold">Search</span>
          </button>

          {/* Quantum-Inspired Optimization Module */}
          <button
            id="nav-quantum-btn"
            onClick={onOpenQuantumModal}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#E74C3C] bg-red-50/70 hover:bg-red-100/70 border border-red-200/80 px-3 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0"
            title="Open Quantum-Inspired Optimization Module"
          >
            <Atom className="w-3.5 h-3.5 text-[#E74C3C] animate-spin" style={{ animationDuration: '14s' }} />
            <span className="hidden xl:inline">Quantum Studio</span>
          </button>

          {/* New Scan / Back to Home Button (when in results view) */}
          {currentView === 'results' && (
            <button
              id="nav-new-scan-btn"
              onClick={onNavigateHome}
              className="flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] px-3.5 py-2 rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Scan</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
