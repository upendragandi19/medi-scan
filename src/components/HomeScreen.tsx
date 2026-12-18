import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  X,
  AlertTriangle,
  Atom,
  ArrowRight,
  ShieldCheck,
  Activity,
  ScanLine,
  PawPrint,
  Pill,
  ExternalLink,
  Search,
  Sparkles,
  Globe,
  Syringe
} from 'lucide-react';
import { SearchBar } from './SearchBar';
import { Medicine } from '../types';
import { VERIFIED_MEDICINES, MEDICINE_CATEGORIES } from '../data/verifiedMedicines';

interface HomeScreenProps {
  onStartAnalysis: (payload: {
    imageBase64?: string;
    mimeType?: string;
    symptoms?: string;
    selectedSampleId?: string;
    isCounterfeitSample?: boolean;
    imagePreviewUrl?: string;
  }) => void;
  onSelectMedicineFromSearch: (med: Medicine) => void;
  discoveredMedicines?: Medicine[];
  onMedicinesDiscovered?: (meds: Medicine[]) => void;
  onOpenQuantumModule: () => void;
  onOpenInjections: () => void;
  onOpenPatientRecords: () => void;
  onOpenVeterinary: () => void;
  isAnalyzing: boolean;
  apiError?: string | null;
  onClearApiError?: () => void;
}

const COMMON_SYMPTOM_TAGS = [
  'Throbbing Headache',
  'High Fever & Chills',
  'Dry Cough & Sore Throat',
  'Acid Reflux & Heartburn',
  'Joint Pain & Swelling',
  'Runny Nose & Sneezing',
  'Muscle Aches',
  'Sinus Congestion'
];

const GOOGLE_SPECIALTY_TOPICS = [
  'Cardiology & Blood Pressure',
  'Dermatology & Skin',
  'Pediatric & Vaccines',
  'Oncology & Biologics',
  'Ophthalmology & ENT'
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartAnalysis,
  onSelectMedicineFromSearch,
  discoveredMedicines = [],
  onMedicinesDiscovered,
  onOpenQuantumModule,
  onOpenInjections,
  onOpenPatientRecords,
  onOpenVeterinary,
  isAnalyzing,
  apiError,
  onClearApiError
}) => {
  const [symptomText, setSymptomText] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);

  // Pharmacopeia filter & Google Drug Database batch loader state
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [catalogFilter, setCatalogFilter] = useState<string>('');
  const [showAllMedicines, setShowAllMedicines] = useState<boolean>(false);
  const [googleTopicInput, setGoogleTopicInput] = useState<string>('');
  const [isLoadingGoogleBatch, setIsLoadingGoogleBatch] = useState<boolean>(false);
  const [googleBatchError, setGoogleBatchError] = useState<string | null>(null);

  const allMedicines = useMemo(
    () => [...discoveredMedicines, ...VERIFIED_MEDICINES],
    [discoveredMedicines]
  );

  const filteredMedicines = useMemo(() => {
    const q = catalogFilter.trim().toLowerCase();
    return allMedicines.filter((med) => {
      const catOk =
        selectedCategory === 'All Categories' ||
        med.category.toLowerCase().includes(selectedCategory.toLowerCase());
      if (!catOk) return false;
      if (!q) return true;
      return (
        med.name.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.brandNames.some((b) => b.toLowerCase().includes(q)) ||
        med.indications.some((ind) => ind.toLowerCase().includes(q)) ||
        med.category.toLowerCase().includes(q)
      );
    });
  }, [allMedicines, selectedCategory, catalogFilter]);

  const visibleMedicines = useMemo(() => {
    if (showAllMedicines || catalogFilter.trim() || selectedCategory !== 'All Categories') {
      return filteredMedicines;
    }
    return filteredMedicines.slice(0, 8);
  }, [filteredMedicines, showAllMedicines, catalogFilter, selectedCategory]);

  const handleFetchFromGoogleDatabase = async (topicQuery: string) => {
    const topic = topicQuery.trim();
    if (!topic) return;
    setIsLoadingGoogleBatch(true);
    setGoogleBatchError(null);
    try {
      const response = await fetch('/api/gemini/google-drug-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Server returned ${response.status}`);
      }
      if (Array.isArray(data.medicines) && data.medicines.length > 0) {
        onMedicinesDiscovered?.(data.medicines);
        setSelectedCategory('All Categories');
        setCatalogFilter('');
        setShowAllMedicines(true);
        setGoogleTopicInput('');
      }
    } catch (err: any) {
      setGoogleBatchError(err?.message || 'Unable to fetch medicines from Google Drug Database right now.');
    } finally {
      setIsLoadingGoogleBatch(false);
    }
  };

  const handleAddSymptomTag = (tag: string) => {
    if (!symptomText.includes(tag)) {
      setSymptomText((prev) => (prev.trim() ? `${prev.trim()}, ${tag}` : tag));
      setInputError(null);
      onClearApiError?.();
    }
  };

  const handleAnalyzeSymptomsClick = () => {
    if (!symptomText.trim()) {
      setInputError('Please enter your symptoms or open the Pill Scanner in the search bar above.');
      return;
    }

    setInputError(null);
    onClearApiError?.();
    onStartAnalysis({
      symptoms: symptomText.trim()
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Top Search Bar with Integrated Pill & Medicine Photo Recognition Scanner */}
      <section className="w-full">
        <div className="max-w-3xl mx-auto">
          <label htmlFor="main-medicine-search-input" className="sr-only">
            Search medicine...
          </label>
          <SearchBar
            extraMedicines={discoveredMedicines}
            onSelectMedicine={onSelectMedicineFromSearch}
            onMedicineDiscovered={(med) => onMedicinesDiscovered?.([med])}
            onAnalyzePillPhoto={onStartAnalysis}
            isAnalyzing={isAnalyzing}
            placeholder="Search any medicine from Google Drug Database or open Pill Scanner..."
          />
          <p className="text-center text-xs text-slate-500 mt-2">
            Search {allMedicines.length}+ verified drugs & Google's live medical index, or click{' '}
            <strong className="text-[#E74C3C]">Pill Scanner</strong> inside the search bar to upload a medicine photo
          </p>
        </div>
      </section>

      {/* Surface API / Validation Errors clearly */}
      {(apiError || inputError) && (
        <div
          id="home-error-banner"
          className="max-w-3xl mx-auto p-3.5 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#E74C3C]"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{apiError || inputError}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setInputError(null);
              onClearApiError?.();
            }}
            className="p-1 text-[#E74C3C] hover:bg-red-100 rounded-lg cursor-pointer"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Workspace: Clinical Pharmacopeia & Google Drug Database (Left) + Symptom Checker & Portals (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (6 cols): Basic Medications, Full Pharmacopeia & Google Drug Database */}
        <section className="lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
              <Pill className="w-5 h-5 text-[#E74C3C]" />
              Medications & Google Drug Index
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              {filteredMedicines.length} Verified Drugs
            </span>
          </div>

          {/* Inline Catalog Filter & Category Tabs */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#E74C3C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="catalog-filter-input"
                type="text"
                value={catalogFilter}
                onChange={(e) => setCatalogFilter(e.target.value)}
                placeholder="Filter by drug name, brand (e.g., Ozempic, Eliquis, Dolo) or symptom..."
                className="w-full pl-9 pr-8 py-2 bg-slate-50 text-xs sm:text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:bg-white focus:outline-none focus:border-[#E74C3C]"
              />
              {catalogFilter && (
                <button
                  type="button"
                  onClick={() => setCatalogFilter('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Clear catalog filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {MEDICINE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white border-[#E74C3C]'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#E74C3C] hover:text-[#E74C3C]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Medication Cards Grid */}
          {visibleMedicines.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {visibleMedicines.map((med) => (
                <div
                  key={med.id}
                  id={`basic-med-card-${med.id}`}
                  onClick={() => onSelectMedicineFromSearch(med)}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#E74C3C] overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  {/* Verified Medication Image */}
                  <div className="relative h-28 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={med.verifiedImageUrl}
                      alt={med.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                    <span className="absolute top-2.5 right-2.5 bg-emerald-600/95 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                      <CheckCircle2 className="w-3 h-3" />
                      {med.sourceCitations && med.sourceCitations.length > 0 ? 'Google Verified' : 'Verified'}
                    </span>
                    <span className="absolute bottom-2 left-3 right-3 text-[11px] font-semibold text-white/95 truncate">
                      {med.category}
                    </span>
                  </div>

                  {/* Medication Details */}
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#E74C3C] transition-colors leading-snug">
                        {med.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#E74C3C] truncate">
                        {med.genericName}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        Used for: {med.indications.slice(0, 3).join(', ')}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 font-mono truncate max-w-[130px]">
                        {med.imprint.split(' ')[0]} · {med.shape.split(' ')[0]}
                      </span>
                      <span className="font-bold text-[#E74C3C] group-hover:underline inline-flex items-center gap-1">
                        <span>View Info</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-2">
              <Pill className="w-7 h-7 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">No local matches for "{catalogFilter}"</p>
              <p className="text-xs text-slate-500">
                Fetch it directly from Google's drug database below or via the top search bar.
              </p>
              {catalogFilter.trim() && (
                <button
                  type="button"
                  onClick={() => handleFetchFromGoogleDatabase(catalogFilter)}
                  disabled={isLoadingGoogleBatch}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Import "{catalogFilter}" from Google Database</span>
                </button>
              )}
            </div>
          )}

          {/* Expand / Collapse All Verified Drugs */}
          {!catalogFilter.trim() && selectedCategory === 'All Categories' && filteredMedicines.length > 8 && (
            <button
              id="toggle-all-medicines-btn"
              type="button"
              onClick={() => setShowAllMedicines((prev) => !prev)}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 hover:text-[#E74C3C] transition-colors cursor-pointer"
            >
              {showAllMedicines
                ? 'Show Top 8 Essential Medications'
                : `Browse All ${filteredMedicines.length} Verified Medications`}
            </button>
          )}

          {/* Live Google Drug Database Batch Importer */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-red-50 text-[#E74C3C]">
                  <Globe className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                    Load Any Specialty from Google Drug Database
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Pulls live FDA/WHO-indexed medications via Google Search Grounding
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <input
                id="google-drug-topic-input"
                type="text"
                value={googleTopicInput}
                onChange={(e) => setGoogleTopicInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleFetchFromGoogleDatabase(googleTopicInput);
                }}
                placeholder="Enter drug class, condition, or specialty (e.g., Migraine, Oncology, Dermatology)..."
                className="flex-1 px-3 py-2 bg-slate-50 text-xs text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:bg-white focus:outline-none focus:border-[#E74C3C]"
              />
              <button
                id="google-drug-fetch-btn"
                type="button"
                onClick={() => handleFetchFromGoogleDatabase(googleTopicInput || 'Top FDA prescribed drugs')}
                disabled={isLoadingGoogleBatch}
                className="cursor-pointer px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] inline-flex items-center gap-1.5 flex-shrink-0 disabled:opacity-60"
              >
                {isLoadingGoogleBatch ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Fetching...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Fetch Drugs</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {GOOGLE_SPECIALTY_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  disabled={isLoadingGoogleBatch}
                  onClick={() => handleFetchFromGoogleDatabase(topic)}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-[#E74C3C] border border-slate-200 transition-colors cursor-pointer disabled:opacity-50"
                >
                  + {topic}
                </button>
              ))}
            </div>

            {googleBatchError && (
              <p className="text-xs font-semibold text-[#E74C3C] bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {googleBatchError}
              </p>
            )}
          </div>
        </section>

        {/* Right Column (6 cols): AI Symptom Checker & Separate Portals */}
        <section className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#E74C3C]" />
                AI Symptom Checker & Health Input
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                Gemini AI Guidance
              </span>
            </div>

            {/* Symptom Input Text Box (White background, RED border) */}
            <div className="space-y-2.5">
              <div className="relative">
                <textarea
                  id="symptom-input-textbox"
                  rows={5}
                  value={symptomText}
                  onChange={(e) => {
                    setSymptomText(e.target.value);
                    setInputError(null);
                    onClearApiError?.();
                  }}
                  placeholder="Describe your symptoms (e.g., severe throbbing headache with sensitivity to light, mild fever, or joint stiffness in morning)..."
                  className="w-full p-4 bg-white text-slate-800 placeholder-slate-400 text-sm sm:text-base rounded-2xl border-2 border-[#E74C3C] shadow-xs focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all resize-none"
                />
                {symptomText && (
                  <button
                    id="clear-symptoms-btn"
                    type="button"
                    onClick={() => setSymptomText('')}
                    className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 p-1 rounded-full transition-colors cursor-pointer"
                    title="Clear symptoms"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Quick Symptom Chips */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Quick-select common symptoms:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {COMMON_SYMPTOM_TAGS.map((tag, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddSymptomTag(tag)}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-red-50 hover:text-[#E74C3C] text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* "Analyze" Button in RED Gradient */}
            <div className="pt-1">
              <button
                id="main-analyze-button"
                type="button"
                onClick={handleAnalyzeSymptomsClick}
                disabled={isAnalyzing}
                className="w-full cursor-pointer py-3.5 px-6 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-[#E74C3C] via-[#DC2626] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] shadow-md shadow-red-500/20 hover:shadow-red-500/30 active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-60"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing Symptoms with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
                    <span>Analyze Symptoms</span>
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </>
                )}
              </button>
              <p className="text-center text-[11px] text-slate-500 mt-2">
                Suggests verified medications tailored to your symptoms using Gemini AI.
              </p>
            </div>
          </div>

          {/* Separate Injections & Disease Uses Directory Banner */}
          <div
            id="injections-portal-banner"
            onClick={onOpenInjections}
            className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#E74C3C] transition-all cursor-pointer group shadow-xs hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-tr from-[#E74C3C] to-[#C0392B] text-white group-hover:scale-105 transition-transform flex-shrink-0 shadow-xs">
                  <Syringe className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#E74C3C] transition-colors">
                      Injections &amp; Disease Uses Directory
                    </h3>
                    <span className="text-[11px] font-medium text-slate-400">
                      · IV / IM / SC Formulary
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Browse injection names for every disease, clinical uses, dosing regimens, and search Google&apos;s drug database by condition.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#E74C3C] group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
            </div>
          </div>

          {/* Separate Patient X-Rays & Medical Reports Portal Banner */}
          <div
            id="patient-records-portal-banner"
            onClick={onOpenPatientRecords}
            className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#E74C3C] transition-all cursor-pointer group shadow-xs hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-tr from-[#E74C3C] to-[#C0392B] text-white group-hover:scale-105 transition-transform flex-shrink-0 shadow-xs">
                  <ScanLine className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#E74C3C] transition-colors">
                      Patient X-Rays & Medical Reports Upload
                    </h3>
                    <span className="text-[11px] font-medium text-slate-400">
                      · Dedicated Portal
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Open the dedicated radiology & clinical documents workspace to upload patient X-ray scans and lab PDFs.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#E74C3C] group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
            </div>
          </div>

          {/* Separate Veterinary Medicines Portal Banner */}
          <div
            id="veterinary-portal-banner"
            onClick={onOpenVeterinary}
            className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#E74C3C] transition-all cursor-pointer group shadow-xs hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-tr from-[#E74C3C] to-[#C0392B] text-white group-hover:scale-105 transition-transform flex-shrink-0 shadow-xs">
                  <PawPrint className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#E74C3C] transition-colors">
                      Veterinary Medicines Portal
                    </h3>
                    <span className="text-[11px] font-medium text-slate-400">
                      · Separate Registry
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Browse all veterinary medications, verify pet/livestock drugs, and check animal symptoms safely by species.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#E74C3C] group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
            </div>
          </div>

          {/* Quantum-Inspired Optimization Module Banner */}
          <div
            id="quantum-preview-banner"
            onClick={onOpenQuantumModule}
            className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#E74C3C] transition-all cursor-pointer group shadow-xs hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-100 text-[#E74C3C] group-hover:scale-105 transition-transform flex-shrink-0">
                  <Atom className="w-5 h-5 animate-spin" style={{ animationDuration: '12s' }} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#E74C3C] transition-colors">
                      Quantum-Inspired Optimization
                    </h3>
                    <span className="text-[11px] font-medium text-slate-400">
                      · Interactive Module
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Simulate Hamiltonian annealing for molecular ligand affinity & counterfeit-resistant cold-chain supply routing.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#E74C3C] group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
