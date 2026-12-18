import React from 'react';
import { X, CheckCircle2, AlertTriangle, ShieldCheck, Factory, Pill, Tag, ExternalLink } from 'lucide-react';
import { Medicine } from '../types';

interface MedicineDetailModalProps {
  medicine: Medicine | null;
  onClose: () => void;
  onScanThisMedicine: (med: Medicine) => void;
}

export const MedicineDetailModal: React.FC<MedicineDetailModalProps> = ({
  medicine,
  onClose,
  onScanThisMedicine
}) => {
  if (!medicine) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/40 backdrop-blur-xs">
      <div
        id="medicine-detail-modal-card"
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-red-50 text-[#E74C3C]">
              <Pill className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
                {medicine.name}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {medicine.isVeterinary
                  ? 'Verified Veterinary Pharmaceutical Record'
                  : medicine.isInjection
                  ? `Verified Parenteral Injection · ${medicine.administrationRoute || 'IV / IM'}`
                  : medicine.dataSource || 'Verified Pharmaceutical Record'}
              </p>
            </div>
          </div>
          <button
            id="close-medicine-modal-btn"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Photos from Verified Dataset */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E74C3C]">
                Verified Photos (Official Pharmaceutical Registry)
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                <CheckCircle2 className="w-3 h-3" /> Genuine Reference
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-video border border-slate-200 group">
                <img
                  src={medicine.verifiedImageUrl}
                  alt={`${medicine.name} verified primary packaging`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 text-[10px] font-semibold bg-black/70 text-white px-2 py-0.5 rounded-md backdrop-blur-xs">
                  Primary Blister / Tablet
                </span>
              </div>

              {medicine.additionalImages && medicine.additionalImages.length > 0 ? (
                <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-video border border-slate-200 group">
                  <img
                    src={medicine.additionalImages[0]}
                    alt={`${medicine.name} verified reference`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-2 left-2 text-[10px] font-semibold bg-black/70 text-white px-2 py-0.5 rounded-md backdrop-blur-xs">
                    Retail Packaging & Foil
                  </span>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
                  <p className="text-xs text-slate-500 font-medium">Physical Pill Characteristics:</p>
                  <p className="text-xs text-slate-800 font-semibold mt-1">Shape: {medicine.shape}</p>
                  <p className="text-xs text-slate-800 font-semibold">Color: {medicine.color}</p>
                  <p className="text-xs text-slate-800 font-semibold">Imprint: {medicine.imprint}</p>
                </div>
              )}
            </div>
          </div>

          {/* Core Drug Metadata */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-red-50/40 p-4 rounded-2xl border border-red-100">
            <div>
              <p className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">Generic Name</p>
              <p className="text-xs sm:text-sm font-bold text-gray-900 mt-0.5">{medicine.genericName}</p>
            </div>
            <div>
              <p className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">Manufacturer</p>
              <p className="text-xs sm:text-sm font-bold text-gray-900 mt-0.5">{medicine.manufacturer}</p>
            </div>
            <div>
              <p className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">Category</p>
              <p className="text-xs sm:text-sm font-bold text-[#E74C3C] mt-0.5">{medicine.category}</p>
            </div>
            <div>
              <p className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">Pill Imprint</p>
              <p className="text-xs sm:text-sm font-bold text-gray-900 mt-0.5">{medicine.imprint}</p>
            </div>
          </div>

          {/* Injectable Route & Clinical Uses Banner */}
          {(medicine.isInjection || medicine.administrationRoute) && (
            <div className="p-4 rounded-2xl bg-red-50/50 border border-red-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E74C3C]">
                  Parenteral Administration Route
                </p>
                <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                  {medicine.administrationRoute || 'IV / IM'}
                </p>
              </div>
              {medicine.diseaseGroup && (
                <span className="px-3 py-1 rounded-full bg-white text-xs font-bold text-[#E74C3C] border border-red-200">
                  {medicine.diseaseGroup}
                </span>
              )}
            </div>
          )}

          {/* Clinical Mechanism & Uses */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Clinical Uses &amp; Therapeutic Profile
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{medicine.description}</p>
          </div>

          {/* Indications & Diseases Treated */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#E74C3C]" />
              {medicine.isInjection
                ? 'Diseases & Conditions Treated'
                : 'Therapeutic Indications (Treated Symptoms)'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {medicine.indications.map((ind, i) => (
                <span
                  key={i}
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700 border border-slate-200"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>

          {/* Veterinary Species & Withdrawal Details (if Veterinary Medicine) */}
          {medicine.isVeterinary && (
            <div className="p-4 rounded-2xl bg-red-50/50 border border-red-200 space-y-2.5">
              {medicine.targetSpecies && medicine.targetSpecies.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E74C3C]">
                    Approved Target Species:
                  </span>
                  {medicine.targetSpecies.map((sp) => (
                    <span
                      key={sp}
                      className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white text-[#E74C3C] border border-red-200"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              )}
              {medicine.withdrawalPeriod && (
                <p className="text-xs text-gray-800 bg-white p-2.5 rounded-xl border border-red-100">
                  <strong className="text-[#E74C3C]">Livestock Withdrawal Period:</strong> {medicine.withdrawalPeriod}
                </p>
              )}
              {medicine.speciesSafetyNotes && medicine.speciesSafetyNotes.length > 0 && (
                <ul className="space-y-1 text-xs text-gray-800">
                  {medicine.speciesSafetyNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#E74C3C] font-black leading-none mt-0.5">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Standard Dosage & Usage */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200">
            <h3 className="text-sm font-bold text-gray-900 mb-1">
              {medicine.isVeterinary ? 'Standard Veterinary Dosage Regimen' : 'Standard Adult Dosage Regimen'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{medicine.standardDosage}</p>
          </div>

          {/* Authenticity Verification Guide (Genuine Markers vs Counterfeit Red Flags) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Genuine Markers */}
            <div className="p-4 rounded-2xl bg-green-50/60 border border-green-200">
              <div className="flex items-center gap-1.5 text-green-800 font-bold text-xs uppercase tracking-wider mb-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                Genuine Verification Markers
              </div>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {medicine.genuineMarkers.map((marker, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-green-600 font-bold leading-none mt-0.5">•</span>
                    <span>{marker}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Counterfeit Warnings */}
            <div className="p-4 rounded-2xl bg-red-50/60 border border-red-200">
              <div className="flex items-center gap-1.5 text-red-800 font-bold text-xs uppercase tracking-wider mb-2">
                <AlertTriangle className="w-4 h-4 text-[#E74C3C]" />
                Counterfeit Red Flags
              </div>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {medicine.counterfeitWarnings.map((warn, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#E74C3C] font-bold leading-none mt-0.5">•</span>
                    <span>{warn}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grounded Google Search Citations (when retrieved via Google Drug Database) */}
          {medicine.sourceCitations && medicine.sourceCitations.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Google Search Grounded Sources
              </p>
              <div className="flex flex-wrap gap-2">
                {medicine.sourceCitations.map((src, idx) => (
                  <a
                    key={idx}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E74C3C] bg-white hover:bg-red-50 px-3 py-1.5 rounded-xl border border-slate-200 transition-colors"
                  >
                    <span className="truncate max-w-[220px]">{src.title || new URL(src.url).hostname}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white border border-slate-200 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            id="modal-test-scan-btn"
            onClick={() => {
              onScanThisMedicine(medicine);
              onClose();
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Simulate Scan on this Drug</span>
          </button>
        </div>
      </div>
    </div>
  );
};
