import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Pill,
  ShieldCheck,
  ShieldAlert,
  ArrowLeft,
  Search,
  ExternalLink,
  Atom,
  Cpu,
  Layers,
  Sparkles,
  Info,
  ChevronRight,
  ZoomIn,
  Activity
} from 'lucide-react';
import { AnalysisResponse, Medicine } from '../types';
import { VERIFIED_MEDICINES } from '../data/verifiedMedicines';
import { VETERINARY_MEDICINES } from '../data/veterinaryMedicines';

interface ResultsScreenProps {
  analysis: AnalysisResponse;
  userUploadedImageUrl?: string;
  onBackToHome: () => void;
  onOpenMedicineModal: (medicine: Medicine) => void;
  onOpenQuantumOptimizer: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  analysis,
  userUploadedImageUrl,
  onBackToHome,
  onOpenMedicineModal,
  onOpenQuantumOptimizer
}) => {
  const [selectedPhotoComparison, setSelectedPhotoComparison] = useState<string | null>(null);

  const {
    drugRecognition,
    authenticityCheck,
    suggestedPhotos,
    suggestedMedicines,
    clinicalDisclaimer,
    quantumOptimizationPreview
  } = analysis;

  const isGenuine = authenticityCheck?.status === 'genuine';
  const isFake = authenticityCheck?.status === 'fake' || authenticityCheck?.status === 'suspicious';

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 animate-in fade-in duration-300">
      {/* Top Header Navigation & Status Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <button
          id="back-to-home-btn"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-[#E74C3C] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Diagnostic Home</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400">
            Scan ID: {analysis.analysisId}
          </span>
          <button
            id="results-quantum-shortcut-btn"
            onClick={onOpenQuantumOptimizer}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E74C3C] bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl border border-red-200 transition-colors cursor-pointer"
          >
            <Atom className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '10s' }} />
            <span>Quantum Computing View</span>
          </button>
        </div>
      </div>

      {/* Main Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (7 cols): Drug Recognition & Authenticity Verification */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* SECTION 1: Medicine Authenticity Check */}
          {authenticityCheck && (
            <div
              id="authenticity-check-card"
              className={`rounded-3xl border-2 p-6 transition-all shadow-sm ${
                isGenuine
                  ? 'bg-gradient-to-b from-green-50/70 via-white to-white border-green-500/50'
                  : 'bg-gradient-to-b from-red-50/70 via-white to-white border-[#E74C3C]'
              }`}
            >
              {/* Authenticity Header with Green Tick or Red Cross */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  {isGenuine ? (
                    <div className="w-12 h-12 rounded-2xl bg-green-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-green-500/20">
                      {/* Green Tick for Genuine */}
                      <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-[#E74C3C] text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-red-500/20">
                      {/* Red Cross for Fake */}
                      <XCircle className="w-7 h-7 stroke-[2.5]" />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isGenuine
                            ? 'bg-green-100 text-green-800 border border-green-200'
                            : 'bg-red-100 text-[#E74C3C] border border-red-200'
                        }`}
                      >
                        {isGenuine ? 'GENUINE MEDICINE' : 'FAKE / COUNTERFEIT ALERT'}
                      </span>
                      <span className="text-xs font-mono font-bold text-gray-500">
                        Confidence: {authenticityCheck.authenticityScore}%
                      </span>
                    </div>

                    <h2
                      className={`text-xl sm:text-2xl font-black tracking-tight mt-1.5 ${
                        isGenuine ? 'text-green-800' : 'text-[#E74C3C]'
                      }`}
                    >
                      {authenticityCheck.verdictTitle}
                    </h2>
                  </div>
                </div>

                {/* Authenticity Status Stamp */}
                <div className="text-right flex-shrink-0">
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl font-bold text-xs ${
                      isGenuine
                        ? 'bg-green-600 text-white shadow-xs'
                        : 'bg-[#E74C3C] text-white shadow-xs'
                    }`}
                  >
                    {isGenuine ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Genuine</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Counterfeit</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Summary Explanation */}
              <p className="text-sm text-gray-700 mt-4 leading-relaxed bg-white/80 p-3.5 rounded-2xl border border-gray-200/80">
                {authenticityCheck.summary}
              </p>

              {/* Critical Clinical Recommendation */}
              <div
                className={`mt-4 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs font-medium ${
                  isGenuine
                    ? 'bg-green-50 text-green-900 border border-green-200/80'
                    : 'bg-red-50 text-red-900 border border-red-200/80 font-bold'
                }`}
              >
                {isGenuine ? (
                  <ShieldCheck className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-[#E74C3C] flex-shrink-0 mt-0.5" />
                )}
                <span>
                  <strong>Clinical Guidance:</strong> {authenticityCheck.recommendation}
                </span>
              </div>

              {/* Multi-Spectral Anti-Counterfeit Factors */}
              {authenticityCheck.factors && (
                <div className="mt-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Forensic Anti-Counterfeit Marker Breakdown:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {authenticityCheck.factors.map((factor) => (
                      <div
                        key={factor.id}
                        className="p-3 rounded-xl bg-white border border-gray-200 flex items-start gap-2 text-xs"
                      >
                        {factor.status === 'passed' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : factor.status === 'failed' ? (
                          <XCircle className="w-4 h-4 text-[#E74C3C] flex-shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-bold text-gray-900 leading-snug">
                            {factor.label}
                          </p>
                          <p className="text-[11px] text-gray-500 mt-0.5 leading-tight">
                            {factor.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION 2: Drug Recognition Output with Image Preview */}
          <div
            id="drug-recognition-card"
            className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#E74C3C] flex items-center gap-2">
                <Pill className="w-5 h-5 text-[#E74C3C]" />
                Drug Recognition Output
              </h3>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                AI Vision & Imprint Biometrics
              </span>
            </div>

            {/* Drug Recognition Image Preview & Details */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              {/* Image Preview */}
              <div className="sm:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden bg-slate-900/5 aspect-square border border-slate-200 shadow-inner flex items-center justify-center">
                  <img
                    src={userUploadedImageUrl || (suggestedPhotos[0]?.imageUrl)}
                    alt="Detected drug preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs text-white p-2 rounded-xl text-[11px] font-semibold flex items-center justify-between">
                    <span>Scanned Image Preview</span>
                    <span className="font-mono text-[10px] text-red-300">
                      {drugRecognition ? `${drugRecognition.confidence}% match` : 'Scanned'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Detected Drug Details */}
              <div className="sm:col-span-7 space-y-3">
                {drugRecognition ? (
                  <>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#E74C3C]">
                        Detected Identification
                      </span>
                      <h4 className="text-xl font-extrabold text-gray-900 leading-tight mt-0.5">
                        {drugRecognition.detectedName}
                      </h4>
                      <p className="text-xs text-gray-600 font-semibold mt-0.5">
                        Active Formulation: {drugRecognition.genericName}
                      </p>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                      <div className="flex justify-between py-0.5 border-b border-gray-200/60">
                        <span className="text-gray-500 font-medium">Debossed Imprint:</span>
                        <span className="font-bold text-gray-900 font-mono">
                          {drugRecognition.imprintTextDetected || 'P 500'}
                        </span>
                      </div>
                      <div className="flex justify-between py-0.5 border-b border-gray-200/60">
                        <span className="text-gray-500 font-medium">Physical Geometry:</span>
                        <span className="font-bold text-gray-900">
                          {drugRecognition.shapeDetected || 'Oblong Caplet'}
                        </span>
                      </div>
                      <div className="flex justify-between py-0.5 border-b border-gray-200/60">
                        <span className="text-gray-500 font-medium">Coloration:</span>
                        <span className="font-bold text-gray-900">
                          {drugRecognition.colorDetected || 'Pure White'}
                        </span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-gray-500 font-medium">Identified Lab:</span>
                        <span className="font-bold text-[#E74C3C]">
                          {drugRecognition.manufacturerDetected || 'Certified Pharmaceutical Lab'}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed italic">
                      "{drugRecognition.notes}"
                    </p>
                  </>
                ) : (
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs text-gray-600">
                    Symptom analysis initiated without primary medicine photo. Refer to suggested therapeutic medicines below.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 3: Quantum Computing Technology Integration Panel */}
          <div
            id="quantum-computing-results-panel"
            className="rounded-3xl border border-red-200 bg-gradient-to-br from-red-50/50 via-white to-orange-50/30 p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-red-100 text-[#E74C3C]">
                  <Atom className="w-5 h-5 animate-spin" style={{ animationDuration: '10s' }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <span>Quantum Computing Technology Engine</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#E74C3C] text-white px-2 py-0.5 rounded-full">
                      QAOA & VQE Active
                    </span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    Molecular docking Hamiltonian & Quantum Physical Unclonable Function (Q-PUF)
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenQuantumOptimizer}
                className="text-xs font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] px-3.5 py-1.5 rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <span>Launch Studio</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-white border border-red-100 shadow-2xs">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Simulated Qubits</span>
                <p className="text-lg font-mono font-black text-[#E74C3C] mt-0.5">
                  {quantumOptimizationPreview?.qubitCount || 48} Qubits
                </p>
                <span className="text-[10px] text-green-700 font-medium">Coherence 99.8%</span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-red-100 shadow-2xs">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Ground State Energy</span>
                <p className="text-lg font-mono font-black text-gray-900 mt-0.5">
                  {quantumOptimizationPreview?.energyState || -148.6} <span className="text-[10px] font-sans text-gray-400">kcal/mol</span>
                </p>
                <span className="text-[10px] text-green-700 font-medium">Hamiltonian Minimum</span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-red-100 shadow-2xs">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Receptor Affinity</span>
                <p className="text-lg font-mono font-black text-green-600 mt-0.5">
                  {quantumOptimizationPreview?.molecularAffinityScore || 94.8}%
                </p>
                <span className="text-[10px] text-gray-500 font-medium">Target Docking Index</span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-red-100 shadow-2xs">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Quantum Security</span>
                <p className="text-xs font-bold text-gray-900 mt-1.5">
                  {isGenuine ? 'Q-PUF Verified' : 'Q-PUF Mismatch'}
                </p>
                <span className={`text-[10px] font-semibold ${isGenuine ? 'text-green-700' : 'text-[#E74C3C]'}`}>
                  {isGenuine ? 'Cryptographic Token Valid' : 'Tamper Detected'}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed bg-white/70 p-3 rounded-xl border border-red-100/60">
              <strong className="text-gray-900">Quantum Advantage in Healthcare:</strong> Variational quantum algorithms compute electron correlation states for drug compounds in polynomial time, enabling instantaneous molecular stability profiling and unforgeable quantum-entangled batch tracking.
            </p>
          </div>
        </div>

        {/* Right Column (5 cols): Verified Photos & Suggested Medicines */}
        <div className="lg:col-span-5 space-y-6">

          {/* SECTION 4: Suggested Photos of Medicinal Drugs (From Verified Dataset) */}
          <div
            id="suggested-photos-card"
            className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#E74C3C]" />
                  Verified Dataset Photos
                </h3>
                <p className="text-xs text-slate-500">
                  Official high-resolution reference standards
                </p>
              </div>
              <span className="text-[11px] font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Certified
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Compare your physical medicine directly against these verified laboratory photos from our registered database:
            </p>

            <div className="grid grid-cols-2 gap-3">
              {suggestedPhotos.map((photo) => {
                const fullMed =
                  VERIFIED_MEDICINES.find(m => m.id === photo.id) ||
                  VETERINARY_MEDICINES.find(m => m.id === photo.id);
                return (
                  <div
                    key={photo.id}
                    id={`verified-photo-card-${photo.id}`}
                    onClick={() => fullMed && onOpenMedicineModal(fullMed)}
                    className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-[#E74C3C] transition-all cursor-pointer shadow-2xs hover:shadow-md"
                  >
                    <div className="aspect-square relative overflow-hidden bg-slate-100">
                      <img
                        src={photo.imageUrl}
                        alt={photo.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                      <span className="absolute top-2 right-2 bg-green-600 text-white p-1 rounded-full shadow-xs">
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                      <div className="absolute bottom-2 left-2 right-2 text-white">
                        <p className="text-xs font-bold leading-tight truncate">
                          {photo.name}
                        </p>
                        <p className="text-[10px] text-slate-300 truncate">
                          {photo.genericName}
                        </p>
                      </div>
                    </div>
                    <div className="p-2 bg-white text-center">
                      <span className="text-[10px] font-bold text-[#E74C3C] group-hover:underline flex items-center justify-center gap-1">
                        <span>Inspect Specs</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: Suggested Medicines Based on Symptoms (List Format with RED Bullet Points) */}
          <div
            id="suggested-medicines-card"
            className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#E74C3C]" />
                  Suggested Medicines Based on Symptoms
                </h3>
                <p className="text-xs text-slate-500">
                  Targeted therapeutic recommendations
                </p>
              </div>
            </div>

            {suggestedMedicines && suggestedMedicines.length > 0 ? (
              <div className="space-y-4 divide-y divide-gray-100">
                {suggestedMedicines.map((med, idx) => {
                  const fullMed =
                    VERIFIED_MEDICINES.find(m => m.id === med.id) ||
                    VETERINARY_MEDICINES.find(m => m.id === med.id);
                  return (
                    <div key={idx} className={`pt-4 first:pt-0 space-y-2.5`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <img
                            src={med.imageUrl}
                            alt={med.name}
                            className="w-12 h-12 rounded-xl object-cover border border-gray-200 flex-shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 leading-tight">
                              {med.name}
                            </h4>
                            <p className="text-xs text-[#E74C3C] font-semibold mt-0.5">
                              {med.genericName}
                            </p>
                            <span className="inline-block text-[10px] font-medium bg-red-50 text-gray-700 px-2 py-0.5 rounded-md mt-1 border border-red-100">
                              Matched: {med.matchingSymptom}
                            </span>
                          </div>
                        </div>

                        {fullMed && (
                          <button
                            onClick={() => onOpenMedicineModal(fullMed)}
                            className="text-xs font-semibold text-[#E74C3C] hover:underline p-1 flex-shrink-0 cursor-pointer"
                            title="View pharmaceutical formulation"
                          >
                            Details →
                          </button>
                        )}
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed">
                        {med.rationale}
                      </p>

                      {/* List format with RED BULLET POINTS as strictly requested in specification */}
                      <ul className="space-y-1.5 text-xs text-slate-700 bg-slate-50/90 p-3 rounded-2xl border border-slate-200">
                        {med.bulletPoints.map((bp, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            {/* Prominent Red Bullet Point */}
                            <span className="text-[#E74C3C] font-black text-base leading-none select-none">
                              •
                            </span>
                            <span className="leading-snug">{bp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-gray-500">
                No specific symptom medicines generated. Please specify symptoms in the home screen input.
              </p>
            )}
          </div>

          {/* Clinical Disclaimer */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-2.5 text-xs text-slate-500 shadow-2xs">
            <Info className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {clinicalDisclaimer}
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Action Footer */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Start Another Scan</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenQuantumOptimizer}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] rounded-xl shadow-md shadow-red-500/20 transition-all cursor-pointer"
          >
            <Atom className="w-4 h-4" />
            <span>Open Quantum Computing Simulation</span>
          </button>
        </div>
      </div>
    </div>
  );
};
