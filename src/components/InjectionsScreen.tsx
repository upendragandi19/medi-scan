import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Syringe,
  Search,
  X,
  Globe,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { Medicine } from '../types';
import { INJECTABLE_MEDICINES, INJECTION_DISEASE_GROUPS } from '../data/injectableMedicines';

interface InjectionsScreenProps {
  onBackToHome: () => void;
  onSelectInjection: (inj: Medicine) => void;
  discoveredInjections?: Medicine[];
  onInjectionsDiscovered?: (injs: Medicine[]) => void;
}

const QUICK_DISEASE_QUERIES = [
  'Bacterial Meningitis',
  'Acute Asthma & Anaphylaxis',
  'Chronic Kidney Anemia',
  'Rheumatoid Arthritis',
  'Rabies & Tetanus Prophylaxis',
  'Deep Vein Thrombosis'
];

export const InjectionsScreen: React.FC<InjectionsScreenProps> = ({
  onBackToHome,
  onSelectInjection,
  discoveredInjections = [],
  onInjectionsDiscovered
}) => {
  const [selectedGroup, setSelectedGroup] = useState<string>('All Diseases');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [diseaseLookupInput, setDiseaseLookupInput] = useState<string>('');
  const [isLookingUp, setIsLookingUp] = useState<boolean>(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lastLookupBanner, setLastLookupBanner] = useState<{
    disease: string;
    count: number;
    citations: { title?: string; url: string }[];
  } | null>(null);

  const allInjections = useMemo(() => {
    const merged = [...discoveredInjections];
    for (const inj of INJECTABLE_MEDICINES) {
      if (!merged.some((m) => m.id === inj.id || m.name.toLowerCase() === inj.name.toLowerCase())) {
        merged.push(inj);
      }
    }
    return merged;
  }, [discoveredInjections]);

  const filteredInjections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allInjections.filter((inj) => {
      const groupOk =
        selectedGroup === 'All Diseases' ||
        (inj.diseaseGroup || '').toLowerCase() === selectedGroup.toLowerCase();
      if (!groupOk) return false;
      if (!q) return true;
      return (
        inj.name.toLowerCase().includes(q) ||
        inj.genericName.toLowerCase().includes(q) ||
        inj.brandNames.some((b) => b.toLowerCase().includes(q)) ||
        inj.indications.some((ind) => ind.toLowerCase().includes(q)) ||
        inj.description.toLowerCase().includes(q) ||
        inj.category.toLowerCase().includes(q) ||
        (inj.administrationRoute || '').toLowerCase().includes(q) ||
        (inj.diseaseGroup || '').toLowerCase().includes(q)
      );
    });
  }, [allInjections, selectedGroup, searchQuery]);

  const handleLookupByDisease = async (diseaseQuery: string) => {
    const disease = diseaseQuery.trim();
    if (!disease) return;

    setIsLookingUp(true);
    setLookupError(null);

    try {
      const response = await fetch('/api/gemini/google-injections-by-disease', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ disease })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Server returned ${response.status}`);
      }

      const returned: Medicine[] = Array.isArray(data.injections) ? data.injections : [];
      if (returned.length > 0) {
        onInjectionsDiscovered?.(returned);
        setSelectedGroup('All Diseases');
        setSearchQuery(disease);
      }
      setLastLookupBanner({
        disease,
        count: returned.length,
        citations: Array.isArray(data.sourceCitations) ? data.sourceCitations : []
      });
      setDiseaseLookupInput('');
    } catch (err: any) {
      setLookupError(err?.message || 'Unable to retrieve injections for this disease right now.');
    } finally {
      setIsLookingUp(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
        <div className="flex items-start gap-3.5">
          <button
            id="injections-back-home-btn"
            type="button"
            onClick={onBackToHome}
            className="p-2.5 rounded-xl bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-[#E74C3C] border border-slate-200 transition-colors cursor-pointer shrink-0 mt-0.5"
            aria-label="Back to Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="p-1.5 rounded-lg bg-gradient-to-tr from-[#E74C3C] to-[#C0392B] text-white">
                <Syringe className="w-4 h-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#E74C3C] tracking-tight">
                Injections &amp; Disease Uses Directory
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Essential IV, IM &amp; Subcutaneous injection names, targeted diseases, clinical uses, dosing, and vial verification markers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-[#E74C3C]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{filteredInjections.length} Injections Listed</span>
          </span>
        </div>
      </div>

      {/* Live Google Search Disease-to-Injection Lookup */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
        <div className="flex items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-red-50 text-[#E74C3C] border border-red-100">
              <Globe className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Find Injections &amp; Uses for Any Disease (Google Drug Database)
              </h2>
              <p className="text-xs text-slate-500">
                Enter any disease or condition to fetch standard-of-care IV, IM &amp; SC injections with live clinical citations.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            id="disease-injection-google-input"
            type="text"
            value={diseaseLookupInput}
            onChange={(e) => setDiseaseLookupInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleLookupByDisease(diseaseLookupInput);
            }}
            placeholder="Type any disease (e.g., Tuberculosis, Typhoid, Severe Migraine, Lupus, Rabies, Cancer)..."
            className="flex-1 px-4 py-2.5 bg-slate-50 text-xs sm:text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:bg-white focus:outline-none focus:border-[#E74C3C]"
          />
          <button
            id="disease-injection-google-btn"
            type="button"
            onClick={() => handleLookupByDisease(diseaseLookupInput)}
            disabled={isLookingUp || !diseaseLookupInput.trim()}
            className="cursor-pointer px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 shadow-xs"
          >
            {isLookingUp ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Searching Google Index...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Find Injections</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
            Quick Lookup:
          </span>
          {QUICK_DISEASE_QUERIES.map((disease) => (
            <button
              key={disease}
              type="button"
              disabled={isLookingUp}
              onClick={() => handleLookupByDisease(disease)}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-700 hover:text-[#E74C3C] border border-slate-200 transition-colors cursor-pointer disabled:opacity-50"
            >
              + {disease}
            </button>
          ))}
        </div>

        {lookupError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#E74C3C] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{lookupError}</span>
          </div>
        )}

        {lastLookupBanner && (
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-800 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Indexed {lastLookupBanner.count} injectable therapies for &ldquo;{lastLookupBanner.disease}&rdquo; from Google Search.
              </span>
            </div>
            {lastLookupBanner.citations.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {lastLookupBanner.citations.slice(0, 3).map((cit, idx) => (
                  <a
                    key={idx}
                    href={cit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-[11px] font-semibold text-emerald-700 hover:underline"
                  >
                    <span className="truncate max-w-[140px]">{cit.title || new URL(cit.url).hostname}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Local Search & Disease Group Filters */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#E74C3C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="injection-directory-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by disease (e.g., Sepsis, Diabetes, Stroke, Migraine, Anemia), injection name, or route (IV, IM, SC)..."
            className="w-full pl-10 pr-9 py-2.5 bg-slate-50 text-xs sm:text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:bg-white focus:outline-none focus:border-[#E74C3C]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label="Clear filter"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {INJECTION_DISEASE_GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                selectedGroup === group
                  ? 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white border-[#E74C3C] shadow-2xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#E74C3C] hover:text-[#E74C3C]'
              }`}
            >
              {group}
            </button>
          ))}
        </div>
      </section>

      {/* Injections Grid */}
      {filteredInjections.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredInjections.map((inj) => (
            <article
              key={inj.id}
              id={`injection-card-${inj.id}`}
              onClick={() => onSelectInjection(inj)}
              className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#E74C3C] overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Visual Vial/Pen Header */}
                <div className="relative h-32 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={inj.verifiedImageUrl}
                    alt={inj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />

                  {/* Route Pill */}
                  <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-xs uppercase tracking-wide">
                    {inj.administrationRoute || 'IV / IM'}
                  </span>

                  {/* Verified Badge */}
                  <span className="absolute top-2.5 right-2.5 bg-emerald-600/95 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                    <CheckCircle2 className="w-3 h-3" />
                    {inj.sourceCitations && inj.sourceCitations.length > 0 ? 'Google Verified' : 'Verified'}
                  </span>

                  <span className="absolute bottom-2 left-3 right-3 text-[11px] font-semibold text-white/95 truncate">
                    {inj.diseaseGroup || inj.category}
                  </span>
                </div>

                {/* Injection Name, Treated Diseases & Clinical Uses */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#E74C3C] transition-colors leading-snug">
                      {inj.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#E74C3C] mt-0.5">
                      {inj.genericName}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {inj.category}
                    </p>
                  </div>

                  {/* Diseases Treated Tags */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Diseases Treated
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {inj.indications.slice(0, 4).map((disease, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-red-50/70 text-[#C0392B] border border-red-100"
                        >
                          {disease}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Uses & Mechanism */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                      Clinical Uses
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {inj.description}
                    </p>
                  </div>

                  {/* Dosage Preview */}
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Standard Regimen
                    </p>
                    <p className="text-[11px] text-slate-700 font-medium mt-0.5 line-clamp-2">
                      {inj.standardDosage}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-4 py-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] bg-slate-50/50">
                <span className="text-slate-500 font-medium truncate max-w-[140px]">
                  {inj.manufacturer}
                </span>
                <span className="font-bold text-[#E74C3C] group-hover:underline inline-flex items-center gap-1">
                  <span>Full Uses &amp; Vial Specs</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center space-y-3">
          <Syringe className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-800">
            No local injection matches found for &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Search Google&apos;s live medical database to pull injectable therapies and clinical uses for &ldquo;{searchQuery}&rdquo;.
          </p>
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => handleLookupByDisease(searchQuery)}
              disabled={isLookingUp}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Find Injections for &ldquo;{searchQuery}&rdquo; via Google</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
