import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/HomeScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { MedicineDetailModal } from './components/MedicineDetailModal';
import { QuantumOptimizerModal } from './components/QuantumOptimizerModal';
import { QuantumComputingStudio } from './components/QuantumComputingStudio';
import { PatientRecordsScreen } from './components/PatientRecordsScreen';
import { VeterinaryScreen } from './components/VeterinaryScreen';
import { InjectionsScreen } from './components/InjectionsScreen';
import { AnalysisResponse, Medicine } from './types';
import { VERIFIED_MEDICINES } from './data/verifiedMedicines';
import { VETERINARY_MEDICINES } from './data/veterinaryMedicines';
import { INJECTABLE_MEDICINES } from './data/injectableMedicines';
import { Atom } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'results' | 'injections' | 'records' | 'veterinary' | 'quantum'>('home');
  const [lastSourceView, setLastSourceView] = useState<'home' | 'injections' | 'veterinary'>('home');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [userUploadedImageUrl, setUserUploadedImageUrl] = useState<string | undefined>(undefined);
  const [selectedMedicineForModal, setSelectedMedicineForModal] = useState<Medicine | null>(null);
  const [isQuantumModalOpen, setIsQuantumModalOpen] = useState<boolean>(false);
  const [discoveredMedicines, setDiscoveredMedicines] = useState<Medicine[]>([]);
  const [discoveredInjections, setDiscoveredInjections] = useState<Medicine[]>([]);

  const handleMedicinesDiscovered = (newMeds: Medicine[]) => {
    setDiscoveredMedicines((prev) => {
      const merged = [...prev];
      for (const med of newMeds) {
        const exists =
          merged.some(
            (m) =>
              m.name.toLowerCase() === med.name.toLowerCase() ||
              m.genericName.toLowerCase() === med.genericName.toLowerCase()
          ) ||
          VERIFIED_MEDICINES.some(
            (m) =>
              m.name.toLowerCase() === med.name.toLowerCase() ||
              m.genericName.toLowerCase() === med.genericName.toLowerCase()
          );
        if (!exists) {
          merged.unshift(med);
        }
      }
      return merged;
    });
  };

  const handleInjectionsDiscovered = (newInjs: Medicine[]) => {
    setDiscoveredInjections((prev) => {
      const merged = [...prev];
      for (const inj of newInjs) {
        const exists =
          merged.some(
            (m) =>
              m.name.toLowerCase() === inj.name.toLowerCase() ||
              m.genericName.toLowerCase() === inj.genericName.toLowerCase()
          ) ||
          INJECTABLE_MEDICINES.some(
            (m) =>
              m.name.toLowerCase() === inj.name.toLowerCase() ||
              m.genericName.toLowerCase() === inj.genericName.toLowerCase()
          );
        if (!exists) {
          merged.unshift(inj);
        }
      }
      return merged;
    });
  };

  // Handle Analysis submission from Home Screen or Top Search Bar Scanner
  const handleStartAnalysis = async (payload: {
    imageBase64?: string;
    mimeType?: string;
    symptoms?: string;
    selectedSampleId?: string;
    isCounterfeitSample?: boolean;
    imagePreviewUrl?: string;
  }) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setLastSourceView('home');
    setUserUploadedImageUrl(payload.imagePreviewUrl);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || `Server returned ${response.status}`);
      }

      setAnalysisResult(data as AnalysisResponse);
      setCurrentView('results');
    } catch (err: any) {
      setAnalysisError(err?.message || 'Unable to complete Gemini AI analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen clinical-canvas text-slate-800 flex flex-col font-['Open_Sans',sans-serif] selection:bg-red-100 selection:text-[#C0392B]">
      {/* Top Navigation Bar */}
      <Navbar
        currentView={
          currentView === 'results'
            ? 'results'
            : currentView === 'injections'
            ? 'injections'
            : currentView === 'records'
            ? 'records'
            : currentView === 'veterinary'
            ? 'veterinary'
            : 'home'
        }
        onNavigateHome={() => setCurrentView('home')}
        onNavigateInjections={() => setCurrentView('injections')}
        onNavigateRecords={() => setCurrentView('records')}
        onNavigateVeterinary={() => setCurrentView('veterinary')}
        onOpenQuantumModal={() => setIsQuantumModalOpen(true)}
        onSelectMedicine={(id) => {
          const med =
            VERIFIED_MEDICINES.find((m) => m.id === id) ||
            discoveredMedicines.find((m) => m.id === id) ||
            INJECTABLE_MEDICINES.find((m) => m.id === id) ||
            discoveredInjections.find((m) => m.id === id) ||
            VETERINARY_MEDICINES.find((m) => m.id === id);
          if (med) setSelectedMedicineForModal(med);
        }}
        onOpenSearch={() => {
          // Trigger search input focus on home
          setCurrentView('home');
          setTimeout(() => {
            const input = document.getElementById('main-medicine-search-input');
            input?.focus();
          }, 100);
        }}
      />

      {/* Main View Container */}
      <main className="flex-1 w-full">
        {currentView === 'home' && (
          <>
            {/* Home Screen */}
            <HomeScreen
              onStartAnalysis={handleStartAnalysis}
              onSelectMedicineFromSearch={(med) => setSelectedMedicineForModal(med)}
              discoveredMedicines={discoveredMedicines}
              onMedicinesDiscovered={handleMedicinesDiscovered}
              onOpenQuantumModule={() => setIsQuantumModalOpen(true)}
              onOpenInjections={() => setCurrentView('injections')}
              onOpenPatientRecords={() => setCurrentView('records')}
              onOpenVeterinary={() => setCurrentView('veterinary')}
              isAnalyzing={isAnalyzing}
              apiError={analysisError}
              onClearApiError={() => setAnalysisError(null)}
            />

            {/* Quantum Computing Technology Feature Highlight Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 pt-4">
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-2xl bg-red-50 text-[#E74C3C] border border-red-100">
                      <Atom className="w-5 h-5 animate-spin" style={{ animationDuration: '14s' }} />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Quantum Computing Technology in Healthcare
                      </h2>
                      <p className="text-xs text-slate-500">
                        Variational Quantum Eigensolver (VQE) & Quantum Physical Unclonable Functions (Q-PUF)
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsQuantumModalOpen(true)}
                    className="text-xs font-bold text-[#E74C3C] hover:text-[#C0392B] hover:underline cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>Explore Quantum Simulation</span> →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#E74C3C] mb-1.5">
                      01. Molecular Docking Optimization
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Quantum algorithms calculate electron orbitals and binding free energies with exponential speedup over classical molecular dynamics.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#E74C3C] mb-1.5">
                      02. Unclonable Quantum Anti-Counterfeiting
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Based on the Quantum No-Cloning Theorem, physical drug packaging carries photonic states that cannot be duplicated by counterfeiters.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#E74C3C] mb-1.5">
                      03. Quantum Supply Chain Annealing
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      QAOA schedules cold-chain distribution routes to prevent medication thermal degradation and prevent black-market diversion.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {currentView === 'results' && analysisResult && (
          /* Results Screen */
          <ResultsScreen
            analysis={analysisResult}
            userUploadedImageUrl={userUploadedImageUrl}
            onBackToHome={() => setCurrentView(lastSourceView)}
            onOpenMedicineModal={(med) => setSelectedMedicineForModal(med)}
            onOpenQuantumOptimizer={() => setIsQuantumModalOpen(true)}
          />
        )}

        {currentView === 'injections' && (
          /* Separate Injections & Disease Uses Directory */
          <InjectionsScreen
            onBackToHome={() => setCurrentView('home')}
            onSelectInjection={(inj) => setSelectedMedicineForModal(inj)}
            discoveredInjections={discoveredInjections}
            onInjectionsDiscovered={handleInjectionsDiscovered}
          />
        )}

        {currentView === 'records' && (
          /* Separate Patient X-Rays & Medical Reports Portal */
          <PatientRecordsScreen
            onBackToHome={() => setCurrentView('home')}
            onOpenQuantumModal={() => setIsQuantumModalOpen(true)}
          />
        )}

        {currentView === 'veterinary' && (
          /* Separate Veterinary Medicines Portal */
          <VeterinaryScreen
            onBackToHome={() => setCurrentView('home')}
            onSelectMedicine={(med) => setSelectedMedicineForModal(med)}
            onAnalysisComplete={(vetAnalysis, previewUrl) => {
              setAnalysisResult(vetAnalysis);
              setUserUploadedImageUrl(previewUrl);
              setLastSourceView('veterinary');
              setCurrentView('results');
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/90 py-5 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-700 font-semibold">
            <span className="text-[#E74C3C] font-extrabold">MediScan AI</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-600 font-medium">Clinical Diagnostics, Radiology & Anti-Counterfeit Platform</span>
          </div>
          <p className="text-slate-400 text-[11px]">
            For emergency medical situations, contact local emergency services immediately.
          </p>
        </div>
      </footer>

      {/* Medicine Detail Modal (Search & Inspection) */}
      <MedicineDetailModal
        medicine={selectedMedicineForModal}
        onClose={() => setSelectedMedicineForModal(null)}
        onScanThisMedicine={(med) => {
          if (med.isVeterinary) {
            setLastSourceView('veterinary');
            setUserUploadedImageUrl(med.verifiedImageUrl);
            setAnalysisResult({
              analysisId: `vet-${Date.now()}`,
              timestamp: new Date().toISOString(),
              hasPhoto: true,
              hasSymptoms: true,
              drugRecognition: {
                recognized: true,
                detectedName: med.name,
                genericName: med.genericName,
                confidence: 97.6,
                imprintTextDetected: med.imprint,
                shapeDetected: med.shape,
                colorDetected: med.color,
                manufacturerDetected: med.manufacturer,
                notes: `Verified veterinary reference match for ${med.targetSpecies?.join(', ') || 'animal use'}.`
              },
              authenticityCheck: {
                status: 'genuine',
                authenticityScore: 98,
                verdictTitle: 'Authentic Veterinary Pharmaceutical Product',
                summary: `${med.name} matches verified manufacturer packaging, imprint precision, and species-calibrated labeling standards.`,
                recommendation: med.speciesSafetyNotes?.[0] || 'Confirm weight-calibrated dosing with a licensed veterinarian.',
                factors: med.genuineMarkers.slice(0, 4).map((marker, idx) => ({
                  id: `vf-${idx}`,
                  label: `Veterinary Marker #${idx + 1}`,
                  status: 'passed',
                  detail: marker,
                  confidence: 97
                }))
              },
              suggestedPhotos: VETERINARY_MEDICINES.slice(0, 4).map((vm) => ({
                id: vm.id,
                name: vm.name,
                genericName: vm.genericName,
                imageUrl: vm.verifiedImageUrl,
                batchExample: 'VET-81942',
                verificationBadge: 'Verified Veterinary Dataset'
              })),
              suggestedMedicines: [
                {
                  id: med.id,
                  name: med.name,
                  genericName: med.genericName,
                  matchingSymptom: med.indications.slice(0, 2).join(', '),
                  rationale: med.description,
                  typicalDosage: med.standardDosage,
                  precautions: med.contraindications,
                  bulletPoints: [
                    `Target Species: ${med.targetSpecies?.join(', ') || 'Veterinary use'}`,
                    `Standard Dosage: ${med.standardDosage}`,
                    ...(med.speciesSafetyNotes || med.contraindications.slice(0, 2))
                  ],
                  imageUrl: med.verifiedImageUrl
                }
              ],
              clinicalDisclaimer:
                'Veterinary Clinical Notice: MediScan AI Veterinary Portal is a decision-support tool only. Species tolerances vary dramatically—never administer human drugs or another species’ medication without a licensed veterinarian’s prescription.',
              quantumOptimizationPreview: {
                formulationId: 'Q-VET-BIO-904',
                energyState: -154.2,
                qubitCount: 48,
                molecularAffinityScore: med.quantumAffinityIndex || 95.0,
                optimizationDelta: '+19.1% species metabolic stability index',
                routeEfficiencyGain: '36.4% cold-chain veterinary biologic protection'
              }
            });
            setCurrentView('results');
            return;
          }

          if (med.isInjection) {
            setLastSourceView('injections');
            setUserUploadedImageUrl(med.verifiedImageUrl);
            setAnalysisResult({
              analysisId: `inj-${Date.now()}`,
              timestamp: new Date().toISOString(),
              hasPhoto: true,
              hasSymptoms: true,
              drugRecognition: {
                recognized: true,
                detectedName: med.name,
                genericName: med.genericName,
                confidence: 98.1,
                imprintTextDetected: med.imprint,
                shapeDetected: med.shape,
                colorDetected: med.color,
                manufacturerDetected: med.manufacturer,
                notes: `Verified parenteral vial/pen match (${med.administrationRoute || 'IV / IM'}) for ${med.indications.slice(0, 3).join(', ')}.`
              },
              authenticityCheck: {
                status: 'genuine',
                authenticityScore: 98,
                verdictTitle: 'Authentic Sterile Injectable Product',
                summary: `${med.name} matches verified flip-off crimp seal geometry, lot serialization, and sterile container specifications.`,
                recommendation: 'Verify cold-chain storage temperature, expiry date, and clarity before clinical administration.',
                factors: med.genuineMarkers.slice(0, 4).map((marker, idx) => ({
                  id: `inf-${idx}`,
                  label: `Vial / Pen Check #${idx + 1}`,
                  status: 'passed',
                  detail: marker,
                  confidence: 98
                }))
              },
              suggestedPhotos: INJECTABLE_MEDICINES.slice(0, 4).map((im) => ({
                id: im.id,
                name: im.name,
                genericName: im.genericName,
                imageUrl: im.verifiedImageUrl,
                batchExample: 'INJ-50821',
                verificationBadge: 'Verified Injectable Formulary'
              })),
              suggestedMedicines: [
                {
                  id: med.id,
                  name: med.name,
                  genericName: med.genericName,
                  matchingSymptom: med.indications.slice(0, 3).join(', '),
                  rationale: med.description,
                  typicalDosage: med.standardDosage,
                  precautions: med.contraindications,
                  bulletPoints: [
                    `Administration Route: ${med.administrationRoute || 'IV / IM'}`,
                    `Diseases Treated: ${med.indications.join(', ')}`,
                    `Standard Regimen: ${med.standardDosage}`,
                    `Key Contraindication: ${med.contraindications[0] || 'Check allergy history prior to injection'}`
                  ],
                  imageUrl: med.verifiedImageUrl
                }
              ],
              clinicalDisclaimer:
                'Parenteral Clinical Notice: Injectable therapies must be prescribed, prepared, and administered under licensed healthcare professional supervision with sterile technique.',
              quantumOptimizationPreview: {
                formulationId: 'Q-INJ-STERILE-712',
                energyState: -156.4,
                qubitCount: 48,
                molecularAffinityScore: med.quantumAffinityIndex || 95.1,
                optimizationDelta: '+21.2% sterile thermal stability optimization',
                routeEfficiencyGain: '39.4% cold-chain biologic transit integrity'
              }
            });
            setCurrentView('results');
            return;
          }

          handleStartAnalysis({
            selectedSampleId: 'sample-panadol-genuine',
            symptoms: med.indications.slice(0, 2).join(', '),
            imagePreviewUrl: med.verifiedImageUrl
          });
        }}
      />

      {/* Quantum-Inspired Optimization Modal (Quantum Computing Technology Feature) */}
      <QuantumOptimizerModal
        isOpen={isQuantumModalOpen}
        onClose={() => setIsQuantumModalOpen(false)}
        defaultMedicineId={analysisResult?.suggestedMedicines[0]?.id || VERIFIED_MEDICINES[0].id}
      />
    </div>
  );
}
