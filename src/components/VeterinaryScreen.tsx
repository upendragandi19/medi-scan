import React, { useState, useMemo, useRef } from 'react';
import {
  PawPrint,
  Search,
  Upload,
  Camera,
  X,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ShieldCheck,
  ArrowRight,
  Pill,
  Activity,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { VETERINARY_MEDICINES, VETERINARY_SPECIES } from '../data/veterinaryMedicines';
import { Medicine, AnalysisResponse } from '../types';

interface VeterinaryScreenProps {
  onBackToHome: () => void;
  onSelectMedicine: (medicine: Medicine) => void;
  onAnalysisComplete: (analysis: AnalysisResponse, previewUrl?: string) => void;
}

const VET_SYMPTOM_CHIPS = [
  'Itching & Skin Rash',
  'Fleas & Ticks',
  'Limping / Joint Pain',
  'Acute Vomiting',
  'Worms / Diarrhea',
  'Tick Fever / Lethargy',
  'Respiratory Cough',
  'Ear Mites'
];

export const VeterinaryScreen: React.FC<VeterinaryScreenProps> = ({
  onBackToHome,
  onSelectMedicine,
  onAnalysisComplete
}) => {
  // Directory search & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpeciesFilter, setSelectedSpeciesFilter] = useState<string>('All Species');

  // Veterinary scan / symptom analyzer state
  const [targetSpecies, setTargetSpecies] = useState<string>('Dogs');
  const [weightKg, setWeightKg] = useState<string>('');
  const [symptoms, setSymptoms] = useState<string>('');
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [dragOver, setDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VETERINARY_MEDICINES.filter((med) => {
      const speciesOk =
        selectedSpeciesFilter === 'All Species' ||
        med.targetSpecies?.some((s) => s.toLowerCase() === selectedSpeciesFilter.toLowerCase());
      if (!speciesOk) return false;
      if (!q) return true;
      return (
        med.name.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.brandNames.some((b) => b.toLowerCase().includes(q)) ||
        med.indications.some((ind) => ind.toLowerCase().includes(q)) ||
        med.category.toLowerCase().includes(q) ||
        (med.targetSpecies || []).some((sp) => sp.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedSpeciesFilter]);

  const handleFileChange = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload an image file (JPEG, PNG, WebP) of the veterinary medicine.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('File size exceeds 15 MB limit.');
      return;
    }
    setErrorMsg(null);
    setMimeType(file.type);
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setPhotoBase64(dataUrl);
      setPhotoPreview(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleAddSymptomChip = (chip: string) => {
    if (!symptoms.includes(chip)) {
      setSymptoms((prev) => (prev.trim() ? `${prev.trim()}, ${chip}` : chip));
    }
  };

  const handleAnalyzeVet = async () => {
    if (!photoBase64 && !symptoms.trim()) {
      setErrorMsg('Please upload a veterinary medicine photo or enter the animal’s symptoms to analyze.');
      return;
    }
    setErrorMsg(null);
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/analyze-veterinary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: photoBase64 || undefined,
          mimeType,
          species: targetSpecies,
          weightKg: weightKg.trim(),
          symptoms: symptoms.trim()
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Server responded with status ${response.status}`);
      }
      onAnalysisComplete(data as AnalysisResponse, photoPreview || undefined);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to complete veterinary medicine analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10">
      {/* Header & Back Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <button
            id="vet-back-home-btn"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-[#E74C3C] transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Human Medicine Scan</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#E74C3C] tracking-tight flex items-center gap-2.5">
            <PawPrint className="w-7 h-7 text-[#E74C3C]" />
            Veterinary Medicines Portal
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Dedicated database, photo verification, and species-safe symptom diagnostics for Dogs, Cats, Cattle, Horses & Poultry
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3.5 py-2 rounded-2xl shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-[#E74C3C]" />
          <span>{VETERINARY_MEDICINES.length} Verified Veterinary Formulations</span>
        </div>
      </div>

      {/* SECTION 1: Veterinary AI Photo Scan & Animal Symptom Checker */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Veterinary Drug Photo Upload */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
              <Camera className="w-5 h-5 text-[#E74C3C]" />
              Veterinary Drug Photo Verification
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Tablets, Vials & Spot-On Pipettes
            </span>
          </div>

          <div
            id="vet-photo-dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files?.[0]) handleFileChange(e.dataTransfer.files[0]);
            }}
            className={`relative rounded-3xl border-2 transition-all p-5 sm:p-6 text-center bg-white flex flex-col items-center justify-center min-h-[260px] ${
              dragOver
                ? 'border-[#E74C3C] bg-red-50/40 scale-[1.01]'
                : photoPreview
                ? 'border-gray-300'
                : 'border-dashed border-red-200 hover:border-[#E74C3C]'
            }`}
          >
            <input
              ref={fileInputRef}
              id="vet-file-upload-input"
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFileChange(e.target.files[0]);
                e.target.value = '';
              }}
              className="hidden"
            />

            {photoPreview ? (
              <div className="relative w-full flex flex-col items-center">
                <div className="relative rounded-2xl overflow-hidden shadow-md max-h-56 w-full bg-gray-900/5 flex items-center justify-center border border-slate-200">
                  <img
                    src={photoPreview}
                    alt="Veterinary medicine preview"
                    className="max-h-52 w-auto object-contain rounded-xl"
                  />
                  <button
                    onClick={() => {
                      setPhotoBase64(null);
                      setPhotoPreview(null);
                    }}
                    className="absolute top-2 right-2 bg-black/70 hover:bg-black text-white p-1.5 rounded-full transition-colors cursor-pointer"
                    title="Remove photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3 text-xs font-semibold text-[#E74C3C] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Replace veterinary medicine photo
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#E74C3C] mx-auto flex items-center justify-center border border-red-100">
                  <Upload className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Upload veterinary pill, vial, or chewable photo
                  </p>
                  <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                    Checks imprint markings, species strength labels (e.g., Dog vs Cat concentration), and counterfeit signs
                  </p>
                </div>
                <button
                  id="vet-upload-photo-btn"
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] rounded-xl shadow-sm transition-all"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Vet Medicine Photo</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Species Selection & Animal Symptom Checker */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#E74C3C]" />
              Animal Species & Symptom Checker
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Species-Safe Guidance
            </span>
          </div>

          {/* Species + Weight row */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-8">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                Target Animal Species
              </label>
              <select
                id="vet-species-select"
                value={targetSpecies}
                onChange={(e) => setTargetSpecies(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white text-gray-800 text-sm font-semibold rounded-xl border border-red-200 focus:border-[#E74C3C] focus:outline-none"
              >
                {VETERINARY_SPECIES.filter((s) => s !== 'All Species').map((sp) => (
                  <option key={sp} value={sp}>
                    {sp}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                Weight (kg, optional)
              </label>
              <input
                id="vet-weight-input"
                type="text"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="e.g., 18"
                className="w-full px-3.5 py-2.5 bg-white text-gray-800 text-sm rounded-xl border border-red-200 focus:border-[#E74C3C] focus:outline-none"
              />
            </div>
          </div>

          {/* Animal Symptom Input Box (White background, RED border) */}
          <div className="space-y-2">
            <div className="relative">
              <textarea
                id="vet-symptom-input"
                rows={4}
                value={symptoms}
                onChange={(e) => {
                  setSymptoms(e.target.value);
                  setErrorMsg(null);
                }}
                placeholder="Describe animal symptoms (e.g., constant scratching and paw licking, visible ticks, limping after exercise, acute vomiting)..."
                className="w-full p-4 bg-white text-gray-800 placeholder-gray-400 text-sm rounded-2xl border-2 border-[#E74C3C] shadow-sm focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all resize-none"
              />
              {symptoms && (
                <button
                  onClick={() => setSymptoms('')}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 p-1 rounded-full cursor-pointer"
                  title="Clear symptoms"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {VET_SYMPTOM_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleAddSymptomChip(chip)}
                  className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-red-50 hover:text-[#E74C3C] text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div
              id="vet-error-msg"
              className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs font-semibold text-[#E74C3C]"
            >
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            id="vet-analyze-btn"
            onClick={handleAnalyzeVet}
            disabled={isAnalyzing}
            className="w-full cursor-pointer py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#E74C3C] via-[#DC2626] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] shadow-lg shadow-red-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 disabled:opacity-60"
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing Veterinary Medicine & Species Safety...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                <span>Analyze Veterinary Medicine & Symptoms</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </section>

      {/* SECTION 2: Complete Separate Veterinary Medicines Directory */}
      <section className="pt-6 border-t border-slate-200 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#E74C3C] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E74C3C]" />
              Complete Verified Veterinary Medicines Directory
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Browse all veterinary-only pharmaceuticals separately with species indications, withdrawal periods & counterfeit warnings
            </p>
          </div>

          {/* Search Veterinary Medicines */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#E74C3C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="vet-directory-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vet medicine or symptom..."
              className="w-full pl-10 pr-9 py-2.5 bg-white text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-slate-300 focus:outline-none focus:border-[#E74C3C] focus:ring-2 focus:ring-red-500/10"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Species Filter Bar */}
        <div className="flex flex-wrap gap-2">
          {VETERINARY_SPECIES.map((sp) => (
            <button
              key={sp}
              id={`vet-filter-${sp.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              onClick={() => setSelectedSpeciesFilter(sp)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                selectedSpeciesFilter === sp
                  ? 'bg-gradient-to-r from-[#E74C3C] to-[#C0392B] text-white border-[#E74C3C] shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#E74C3C] hover:text-[#E74C3C]'
              }`}
            >
              {sp}
            </button>
          ))}
        </div>

        {/* Veterinary Medicine Cards Grid */}
        {filteredMedicines.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedicines.map((med) => (
              <div
                key={med.id}
                id={`vet-card-${med.id}`}
                onClick={() => onSelectMedicine(med)}
                className="group bg-white rounded-3xl border border-slate-200/90 hover:border-[#E74C3C] p-4 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 relative flex-shrink-0">
                      <img
                        src={med.verifiedImageUrl}
                        alt={med.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <span className="absolute bottom-1 right-1 bg-green-600 text-white p-0.5 rounded-full shadow-xs">
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#E74C3C]">
                        {med.category}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-[#E74C3C] transition-colors leading-snug">
                        {med.name}
                      </h3>
                      <p className="text-xs text-slate-600 font-medium truncate">
                        {med.genericName}
                      </p>
                    </div>
                  </div>

                  {/* Species Badges */}
                  {med.targetSpecies && (
                    <div className="flex flex-wrap gap-1.5">
                      {med.targetSpecies.map((sp) => (
                        <span
                          key={sp}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-red-50 text-[#E74C3C] border border-red-100"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {med.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-mono truncate max-w-[170px]">
                    {med.manufacturer}
                  </span>
                  <span className="font-bold text-[#E74C3C] group-hover:underline inline-flex items-center gap-1 flex-shrink-0">
                    <span>Specs & Safety</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-3xl border border-slate-200 bg-white text-center shadow-2xs">
            <Pill className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No matching veterinary medicines found</p>
            <p className="text-xs text-slate-500 mt-1">
              Try clearing your search or switching back to "All Species".
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
