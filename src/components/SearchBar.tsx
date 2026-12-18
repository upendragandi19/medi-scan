import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  CheckCircle2,
  Pill,
  ChevronRight,
  Sparkles,
  Camera,
  Upload,
  AlertTriangle,
  ShieldCheck,
  ScanLine,
  ArrowRight
} from 'lucide-react';
import { Medicine } from '../types';
import { VERIFIED_MEDICINES, SAMPLE_INPUT_PHOTOS } from '../data/verifiedMedicines';

interface SearchBarProps {
  onSelectMedicine: (medicine: Medicine) => void;
  extraMedicines?: Medicine[];
  onMedicineDiscovered?: (medicine: Medicine) => void;
  onAnalyzePillPhoto?: (payload: {
    imageBase64?: string;
    mimeType?: string;
    symptoms?: string;
    selectedSampleId?: string;
    isCounterfeitSample?: boolean;
    imagePreviewUrl?: string;
  }) => void;
  isAnalyzing?: boolean;
  autoFocus?: boolean;
  className?: string;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectMedicine,
  extraMedicines = [],
  onMedicineDiscovered,
  onAnalyzePillPhoto,
  isAnalyzing = false,
  autoFocus = false,
  className = '',
  placeholder = 'Search medicine...'
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Medicine[]>(VERIFIED_MEDICINES.slice(0, 6));
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeminiLookupLoading, setIsGeminiLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Embedded Pill & Medicine Photo Recognition Scanner state
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [selectedPhotoBase64, setSelectedPhotoBase64] = useState<string | null>(null);
  const [selectedPhotoPreview, setSelectedPhotoPreview] = useState<string | null>(null);
  const [selectedMimeType, setSelectedMimeType] = useState<string>('image/jpeg');
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);
  const [isCounterfeitSample, setIsCounterfeitSample] = useState(false);
  const [scannerNotes, setScannerNotes] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [scannerError, setScannerError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown / scanner when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Live search query with debouncing
  useEffect(() => {
    const combinedLocal = [...extraMedicines, ...VERIFIED_MEDICINES];
    if (!query.trim()) {
      setResults(combinedLocal.slice(0, 6));
      setIsLoading(false);
      setLookupError(null);
      return;
    }

    setIsLoading(true);
    setLookupError(null);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (response.ok) {
          const data = await response.json();
          setResults(data.results || []);
        } else {
          const q = query.toLowerCase();
          const filtered = combinedLocal.filter(
            (m) =>
              m.name.toLowerCase().includes(q) ||
              m.genericName.toLowerCase().includes(q) ||
              m.brandNames.some((b) => b.toLowerCase().includes(q)) ||
              m.indications.some((ind) => ind.toLowerCase().includes(q)) ||
              m.category.toLowerCase().includes(q)
          );
          setResults(filtered);
        }
      } catch {
        const q = query.toLowerCase();
        const filtered = combinedLocal.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.genericName.toLowerCase().includes(q) ||
            m.brandNames.some((b) => b.toLowerCase().includes(q)) ||
            m.indications.some((ind) => ind.toLowerCase().includes(q)) ||
            m.category.toLowerCase().includes(q)
        );
        setResults(filtered);
      } finally {
        setIsLoading(false);
      }
    }, 180);

    return () => clearTimeout(timer);
  }, [query, extraMedicines]);

  const handleSelect = (medicine: Medicine) => {
    onSelectMedicine(medicine);
    setIsOpen(false);
    setQuery('');
  };

  const handleGeminiMedicineLookup = async () => {
    if (!query.trim()) return;
    setIsGeminiLookupLoading(true);
    setLookupError(null);
    try {
      const response = await fetch('/api/gemini/medicine-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query.trim() })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Google Drug Database lookup failed.');
      }
      if (data.medicine) {
        onMedicineDiscovered?.(data.medicine);
        handleSelect(data.medicine);
      }
    } catch (err: any) {
      setLookupError(err?.message || 'Unable to query Google Drug Database right now.');
    } finally {
      setIsGeminiLookupLoading(false);
    }
  };

  const handleFileChange = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setScannerError('Please upload an image file (JPEG, PNG, WebP).');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setScannerError('File size is too large (maximum 15MB).');
      return;
    }

    setScannerError(null);
    setSelectedSampleId(null);
    setIsCounterfeitSample(false);
    setSelectedMimeType(file.type);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setSelectedPhotoBase64(result);
      setSelectedPhotoPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: (typeof SAMPLE_INPUT_PHOTOS)[0]) => {
    setSelectedSampleId(sample.id);
    setSelectedPhotoPreview(sample.imageUrl);
    setSelectedPhotoBase64(null);
    setIsCounterfeitSample(sample.type === 'counterfeit');
    setScannerError(null);
    if (sample.simulatedSymptoms && !scannerNotes.trim()) {
      setScannerNotes(sample.simulatedSymptoms);
    }
  };

  const handleRemovePhoto = () => {
    setSelectedPhotoBase64(null);
    setSelectedPhotoPreview(null);
    setSelectedSampleId(null);
    setIsCounterfeitSample(false);
  };

  const handleTriggerScanAnalyze = () => {
    if (!selectedPhotoPreview && !selectedSampleId) {
      setScannerError('Please upload a pill/medicine photo or pick a sample pill first.');
      return;
    }
    setScannerError(null);
    onAnalyzePillPhoto?.({
      imageBase64: selectedPhotoBase64 || undefined,
      mimeType: selectedMimeType,
      symptoms: scannerNotes.trim(),
      selectedSampleId: selectedSampleId || undefined,
      isCounterfeitSample,
      imagePreviewUrl: selectedPhotoPreview || undefined
    });
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Top Search Bar with Integrated Pill & Medicine Photo Recognition Scanner Trigger */}
      <div className="relative flex items-center bg-white rounded-2xl border border-slate-200 shadow-sm focus-within:border-[#E74C3C] focus-within:ring-4 focus-within:ring-red-500/10 transition-all">
        <div className="pl-4 pr-2 pointer-events-none text-[#E74C3C]">
          <Search className="w-5 h-5" />
        </div>

        <input
          id="main-medicine-search-input"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setIsScannerOpen(false);
          }}
          onFocus={() => {
            if (!isScannerOpen) setIsOpen(true);
          }}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="flex-1 min-w-0 py-3.5 pr-2 bg-transparent text-gray-800 placeholder-gray-400 text-sm sm:text-base focus:outline-none"
        />

        {query && (
          <button
            id="clear-search-btn"
            type="button"
            onClick={() => {
              setQuery('');
              setResults(VERIFIED_MEDICINES.slice(0, 5));
            }}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full transition-colors cursor-pointer"
            aria-label="Clear search text"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Pill & Medicine Photo Recognition Scanner Button INSIDE the Search Bar */}
        {onAnalyzePillPhoto && (
          <div className="pr-2 pl-1 flex items-center">
            <span className="h-6 w-px bg-gray-200 mr-2" aria-hidden="true" />
            <button
              id="searchbar-open-scanner-btn"
              type="button"
              onClick={() => {
                setIsScannerOpen((prev) => !prev);
                setIsOpen(false);
              }}
              aria-expanded={isScannerOpen}
              className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                isScannerOpen
                  ? 'bg-gray-900 text-white shadow-xs'
                  : 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white hover:from-[#d94131] hover:to-[#a93226] shadow-xs'
              }`}
              title="Open Pill & Medicine Photo Recognition Scanner"
            >
              <Camera className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isScannerOpen ? 'Close Scanner' : 'Pill Scanner'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Expanded Pill & Medicine Photo Recognition Scanner (Visible once opened from Search Bar) */}
      {isScannerOpen && (
        <div
          id="searchbar-pill-scanner-panel"
          className="mt-3 bg-white rounded-3xl border border-red-200 shadow-lg shadow-slate-900/5 p-5 sm:p-6 space-y-4 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#E74C3C] flex items-center justify-center border border-red-100">
                <ScanLine className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#E74C3C]">
                  Pill & Medicine Photo Recognition Scanner
                </h2>
                <p className="text-[11px] text-gray-500">
                  Powered by Gemini AI Vision for imprint detection & counterfeit checks
                </p>
              </div>
            </div>

            <button
              id="close-searchbar-scanner-btn"
              type="button"
              onClick={() => setIsScannerOpen(false)}
              className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close scanner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Upload Dropzone & Visible Upload Options */}
          <div
            id="photo-upload-dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files?.[0]) {
                handleFileChange(e.dataTransfer.files[0]);
              }
            }}
            className={`relative rounded-2xl border-2 transition-all p-5 text-center bg-slate-50/70 flex flex-col items-center justify-center ${
              dragOver
                ? 'border-[#E74C3C] bg-red-50/40 scale-[1.01]'
                : selectedPhotoPreview
                ? 'border-slate-300 bg-white'
                : 'border-dashed border-red-200 hover:border-[#E74C3C]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFileChange(e.target.files[0]);
                e.target.value = '';
              }}
              className="hidden"
              id="file-upload-input"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFileChange(e.target.files[0]);
                e.target.value = '';
              }}
              className="hidden"
              id="camera-upload-input"
            />

            {selectedPhotoPreview ? (
              <div className="relative w-full flex flex-col items-center">
                <div className="relative rounded-2xl overflow-hidden shadow-sm max-h-52 w-full bg-gray-900/5 flex items-center justify-center border border-gray-200">
                  <img
                    src={selectedPhotoPreview}
                    alt="Medicine input preview"
                    className="max-h-48 w-auto object-contain rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    id="remove-selected-photo-btn"
                    type="button"
                    onClick={handleRemovePhoto}
                    className="absolute top-2 right-2 bg-black/70 hover:bg-black text-white p-1.5 rounded-full transition-colors cursor-pointer"
                    title="Remove image"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {isCounterfeitSample && (
                    <span className="absolute bottom-2 left-2 bg-[#E74C3C] text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Suspect Counterfeit Test Sample
                    </span>
                  )}
                  {!isCounterfeitSample && selectedSampleId && (
                    <span className="absolute bottom-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified Factory Sample
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2.5 text-xs font-semibold text-[#E74C3C] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload a different pill photo
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#E74C3C] mx-auto flex items-center justify-center border border-red-100">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Upload pill, blister strip, or bottle photo
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5 max-w-md mx-auto">
                    Drag & drop an image or choose an upload option below to identify the drug and check authenticity
                  </p>
                </div>

                {/* Visible Upload & Camera Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    id="upload-photo-btn"
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] rounded-xl shadow-sm transition-all"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                  </button>

                  <button
                    id="camera-capture-btn"
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 rounded-xl border border-gray-200 transition-colors"
                  >
                    <Camera className="w-4 h-4 text-[#E74C3C]" />
                    <span>Take Photo</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 1-Click Test Sample Pills */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E74C3C]" />
                Quick sample scans:
              </span>
              <span className="text-[10px] text-gray-400">Click to test scanner</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SAMPLE_INPUT_PHOTOS.map((sample) => (
                <button
                  key={sample.id}
                  id={`sample-pill-btn-${sample.id}`}
                  type="button"
                  onClick={() => handleSelectSample(sample)}
                  className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-2 text-left ${
                    selectedSampleId === sample.id
                      ? 'border-[#E74C3C] bg-red-50/70 shadow-xs'
                      : 'border-gray-200 bg-white hover:border-red-300'
                  }`}
                >
                  <img
                    src={sample.imageUrl}
                    alt={sample.title}
                    className="w-9 h-9 object-cover rounded-lg border border-gray-200 flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-gray-800 truncate">
                      {sample.title.split(' ')[1] || sample.title}
                    </p>
                    <span
                      className={`text-[9px] font-semibold px-1.5 py-0.2 rounded ${
                        sample.type === 'counterfeit'
                          ? 'bg-red-100 text-[#E74C3C]'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {sample.type === 'counterfeit' ? 'Fake Test' : 'Genuine'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Optional quick symptom note inside scanner */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="scanner-symptom-note-input"
              type="text"
              value={scannerNotes}
              onChange={(e) => setScannerNotes(e.target.value)}
              placeholder="Optional: add symptoms (e.g., headache, fever) for combined AI review..."
              className="flex-1 px-3.5 py-2.5 bg-white text-sm text-gray-800 placeholder-gray-400 rounded-xl border border-red-200 focus:outline-none focus:border-[#E74C3C]"
            />

            <button
              id="scanner-analyze-photo-btn"
              type="button"
              onClick={handleTriggerScanAnalyze}
              disabled={isAnalyzing}
              className="cursor-pointer px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] shadow-md shadow-red-500/20 flex items-center justify-center gap-2 disabled:opacity-60 flex-shrink-0"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Analyze Pill Photo</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {scannerError && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs font-semibold text-[#E74C3C]">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>{scannerError}</span>
            </div>
          )}
        </div>
      )}

      {/* Search Autocomplete Dropdown (Shown when typing or focusing search input, and scanner is closed) */}
      {isOpen && !isScannerOpen && (
        <div
          id="medicine-search-results-dropdown"
          className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50 divide-y divide-gray-100 max-h-[440px] overflow-y-auto"
        >
          <div className="px-4 py-2.5 bg-gray-50 flex items-center justify-between text-xs font-semibold text-gray-600">
            <span className="flex items-center gap-1.5 text-gray-700">
              <Sparkles className="w-3.5 h-3.5 text-[#E74C3C]" />
              {query.trim() ? `Verified Matches (${results.length})` : 'Popular Verified Medicines'}
            </span>
            <span className="text-[11px] text-gray-400 font-normal">Click to inspect photos & details</span>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-[#E74C3C] border-t-transparent rounded-full animate-spin" />
              <span>Searching verified pharmaceutical index...</span>
            </div>
          ) : (
            <>
              {results.length > 0 ? (
                results.map((med) => (
                  <div
                    key={med.id}
                    id={`search-item-${med.id}`}
                    onClick={() => handleSelect(med)}
                    className="p-3.5 hover:bg-red-50/50 transition-colors cursor-pointer flex items-center gap-3 group"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200 relative">
                      <img
                        src={med.verifiedImageUrl}
                        alt={med.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <span className="absolute bottom-1 right-1 bg-green-600 text-white p-0.5 rounded-full shadow-xs">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#E74C3C] transition-colors truncate">
                          {med.name}
                        </h4>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-red-50 text-[#E74C3C] border border-red-200/60 flex-shrink-0">
                          {med.category.split('&')[0].trim()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">
                        <span className="font-semibold text-gray-700">Generic:</span> {med.genericName}
                      </p>
                      <p className="text-[11px] text-gray-500 truncate mt-0.5">
                        <span className="text-gray-400">Indications:</span> {med.indications.slice(0, 3).join(', ')}
                      </p>
                    </div>

                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#E74C3C] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </div>
                ))
              ) : (
                <div className="p-6 text-center">
                  <Pill className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-700">No local registry match for "{query}"</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Search Google's live drug database below to fetch official FDA/WHO prescribing & packaging details.
                  </p>
                </div>
              )}

              {/* Google Search Grounded Drug Database Lookup Action */}
              {query.trim().length > 1 && (
                <div className="p-3 bg-red-50/40">
                  <button
                    id="gemini-medicine-lookup-btn"
                    type="button"
                    onClick={handleGeminiMedicineLookup}
                    disabled={isGeminiLookupLoading}
                    className="w-full cursor-pointer py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                  >
                    {isGeminiLookupLoading ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Searching Google Drug Database for "{query}"...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Search Google Drug Database for "{query}"</span>
                      </>
                    )}
                  </button>
                  {lookupError && (
                    <p className="text-[11px] font-semibold text-[#E74C3C] mt-2 text-center">
                      {lookupError}
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
