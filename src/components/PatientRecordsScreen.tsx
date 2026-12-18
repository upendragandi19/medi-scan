import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  ScanLine,
  X,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  User,
  ZoomIn,
  Atom,
  ShieldCheck,
  Activity,
  FileSpreadsheet,
  Image as ImageIcon,
  Contrast,
  Sparkles,
  Info,
  RotateCcw
} from 'lucide-react';
import { UploadedMedicalFile, PatientRecordsAnalysisResponse } from '../types';

interface PatientRecordsScreenProps {
  onBackToHome: () => void;
  onOpenQuantumModal: () => void;
}

const XRAY_REGIONS = [
  'Auto-Detect',
  'Chest (PA / AP / Lateral)',
  'Orthopedic / Limb / Joint',
  'Spine / Cervical / Lumbar',
  'Dental / Panoramic',
  'Abdominal / Pelvis'
];

export const PatientRecordsScreen: React.FC<PatientRecordsScreenProps> = ({
  onBackToHome,
  onOpenQuantumModal
}) => {
  // Patient metadata (optional)
  const [patientRef, setPatientRef] = useState('');
  const [age, setAge] = useState('');
  const [sex, setSex] = useState('');
  const [clinicalNotes, setClinicalNotes] = useState('');

  // Separate file lists for X-Rays and Medical Reports
  const [xrayFiles, setXrayFiles] = useState<UploadedMedicalFile[]>([]);
  const [reportFiles, setReportFiles] = useState<UploadedMedicalFile[]>([]);
  const [pastedReportText, setPastedReportText] = useState('');

  // UI states
  const [xrayDragOver, setXrayDragOver] = useState(false);
  const [reportDragOver, setReportDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<PatientRecordsAnalysisResponse | null>(null);

  // Lightbox for X-Ray inspection
  const [zoomedXray, setZoomedXray] = useState<UploadedMedicalFile | null>(null);
  const [invertRadiology, setInvertRadiology] = useState(false);

  const xrayInputRef = useRef<HTMLInputElement>(null);
  const reportInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const readFileAsBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
      reader.readAsDataURL(file);
    });

  const readFileAsText = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
      reader.readAsText(file);
    });

  const handleXrayUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMsg(null);

    const added: UploadedMedicalFile[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) {
        setErrorMsg(`"${file.name}" is not an image file. Please upload X-ray scans as PNG, JPEG, or WebP images.`);
        continue;
      }
      if (file.size > 15 * 1024 * 1024) {
        setErrorMsg(`"${file.name}" exceeds the 15 MB per-file limit.`);
        continue;
      }
      const base64Data = await readFileAsBase64(file);
      added.push({
        id: `xray-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        category: 'xray',
        base64Data,
        previewUrl: base64Data,
        xrayRegion: 'Auto-Detect'
      });
    }

    if (added.length > 0) {
      setXrayFiles((prev) => [...prev, ...added]);
    }
  };

  const handleReportUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMsg(null);

    const added: UploadedMedicalFile[] = [];
    for (const file of Array.from(files)) {
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      const isImage = file.type.startsWith('image/');
      const isText =
        file.type.startsWith('text/') ||
        file.name.toLowerCase().endsWith('.txt') ||
        file.name.toLowerCase().endsWith('.csv');

      if (!isPdf && !isImage && !isText) {
        setErrorMsg(`"${file.name}" is not supported. Upload PDF documents, scanned report images (PNG/JPEG), or TXT/CSV files.`);
        continue;
      }
      if (file.size > 15 * 1024 * 1024) {
        setErrorMsg(`"${file.name}" exceeds the 15 MB per-file limit.`);
        continue;
      }

      if (isText) {
        const textContent = await readFileAsText(file);
        added.push({
          id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          size: file.size,
          mimeType: file.type || 'text/plain',
          category: 'report',
          base64Data: '',
          textContent
        });
      } else {
        const base64Data = await readFileAsBase64(file);
        added.push({
          id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          size: file.size,
          mimeType: isPdf ? 'application/pdf' : file.type,
          category: 'report',
          base64Data,
          previewUrl: isImage ? base64Data : undefined
        });
      }
    }

    if (added.length > 0) {
      setReportFiles((prev) => [...prev, ...added]);
    }
  };

  const handleAnalyzeRecords = async () => {
    if (xrayFiles.length === 0 && reportFiles.length === 0 && pastedReportText.trim().length === 0) {
      setErrorMsg('Please upload at least one X-Ray image, upload a medical report, or paste report text before analyzing.');
      return;
    }

    setErrorMsg(null);
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/analyze-patient-records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientRef,
          age,
          sex,
          clinicalNotes,
          pastedReportText,
          xrays: xrayFiles.map((x) => ({
            name: x.name,
            mimeType: x.mimeType,
            base64Data: x.base64Data,
            xrayRegion: x.xrayRegion
          })),
          reports: reportFiles.map((r) => ({
            name: r.name,
            mimeType: r.mimeType,
            base64Data: r.base64Data,
            textContent: r.textContent
          }))
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Server responded with status ${response.status}`);
      }

      setAnalysisResult(data as PatientRecordsAnalysisResponse);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to complete patient record analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleResetCase = () => {
    setAnalysisResult(null);
    setXrayFiles([]);
    setReportFiles([]);
    setPastedReportText('');
    setClinicalNotes('');
    setPatientRef('');
    setAge('');
    setSex('');
    setErrorMsg(null);
  };

  // Render Results View if analysis is complete
  if (analysisResult) {
    const isNormal = analysisResult.triageLevel === 'normal';
    const isUrgent = analysisResult.triageLevel === 'urgent';

    return (
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <button
            id="records-back-upload-btn"
            onClick={() => setAnalysisResult(null)}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-[#E74C3C] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to X-Ray & Report Upload</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400">
              Case ID: {analysisResult.analysisId}
            </span>
            <button
              onClick={handleResetCase}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] px-3.5 py-2 rounded-xl shadow-xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Patient Upload</span>
            </button>
          </div>
        </div>

        {/* Triage Summary Banner */}
        <div
          id="patient-triage-banner"
          className={`rounded-3xl border-2 p-6 shadow-sm ${
            isNormal
              ? 'bg-gradient-to-b from-green-50/70 via-white to-white border-green-500/50'
              : isUrgent
              ? 'bg-gradient-to-b from-red-50/80 via-white to-white border-[#E74C3C]'
              : 'bg-gradient-to-b from-amber-50/70 via-white to-white border-amber-400/70'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              {isNormal ? (
                <div className="w-12 h-12 rounded-2xl bg-green-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-green-500/20">
                  <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
                </div>
              ) : isUrgent ? (
                <div className="w-12 h-12 rounded-2xl bg-[#E74C3C] text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-red-500/20">
                  <XCircle className="w-7 h-7 stroke-[2.5]" />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-amber-500/20">
                  <AlertTriangle className="w-7 h-7 stroke-[2.5]" />
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      isNormal
                        ? 'bg-green-100 text-green-800 border-green-200'
                        : isUrgent
                        ? 'bg-red-100 text-[#E74C3C] border-red-200'
                        : 'bg-amber-100 text-amber-800 border-amber-200'
                    }`}
                  >
                    {isNormal
                      ? 'ROUTINE / NO ACUTE FLAGS'
                      : isUrgent
                      ? 'URGENT CLINICAL REVIEW ADVISED'
                      : 'PHYSICIAN ATTENTION RECOMMENDED'}
                  </span>
                  {analysisResult.patientSummary.patientRef && (
                    <span className="text-xs font-semibold text-gray-600 bg-white px-2.5 py-0.5 rounded-full border border-gray-200">
                      Ref: {analysisResult.patientSummary.patientRef}
                    </span>
                  )}
                  {(analysisResult.patientSummary.age || analysisResult.patientSummary.sex) && (
                    <span className="text-xs text-gray-500 font-medium">
                      {[analysisResult.patientSummary.age && `Age ${analysisResult.patientSummary.age}`, analysisResult.patientSummary.sex]
                        .filter(Boolean)
                        .join(' • ')}
                    </span>
                  )}
                </div>

                <h2
                  className={`text-xl sm:text-2xl font-black tracking-tight mt-2 ${
                    isNormal ? 'text-green-800' : isUrgent ? 'text-[#E74C3C]' : 'text-gray-900'
                  }`}
                >
                  {analysisResult.triageSummary}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Main Results Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (6 cols): X-Ray Imaging & Observations */}
          <div className="lg:col-span-6 space-y-6">
            {xrayFiles.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#E74C3C] flex items-center gap-2">
                    <ScanLine className="w-5 h-5 text-[#E74C3C]" />
                    Patient X-Ray & Radiology Findings
                  </h3>
                  {analysisResult.xrayAnalysis?.confidence ? (
                    <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {analysisResult.xrayAnalysis.confidence}% confidence
                    </span>
                  ) : null}
                </div>

                {/* X-Ray Thumbnail Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {xrayFiles.map((xray) => (
                    <div
                      key={xray.id}
                      onClick={() => setZoomedXray(xray)}
                      className="group relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-300 aspect-square cursor-pointer"
                    >
                      <img
                        src={xray.previewUrl}
                        alt={xray.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute top-2 right-2 bg-black/70 text-white p-1.5 rounded-full">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                      <div className="absolute bottom-2 left-2 right-2 text-white">
                        <p className="text-xs font-bold truncate">{xray.name}</p>
                        <p className="text-[10px] text-red-300">{xray.xrayRegion}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {analysisResult.xrayAnalysis && analysisResult.xrayAnalysis.analyzed && (
                  <div className="space-y-4 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Modality & Region
                        </span>
                        <p className="font-bold text-slate-900 mt-0.5">
                          {analysisResult.xrayAnalysis.modalityAndRegion}
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Radiograph Quality
                        </span>
                        <p className="font-bold text-slate-900 mt-0.5">
                          {analysisResult.xrayAnalysis.imageQuality}
                        </p>
                      </div>
                    </div>

                    {/* Key Radiological Observations */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Key Radiological Observations
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-700 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200">
                        {analysisResult.xrayAnalysis.keyFindings.map((finding, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#E74C3C] font-black text-base leading-none select-none">•</span>
                            <span className="leading-snug">{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Potential Impressions */}
                    {analysisResult.xrayAnalysis.potentialImpressions.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#E74C3C]">
                          Radiology Impressions
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-800 bg-red-50/40 p-3.5 rounded-2xl border border-red-100">
                          {analysisResult.xrayAnalysis.potentialImpressions.map((imp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#E74C3C] font-black text-base leading-none select-none">•</span>
                              <span className="font-medium leading-snug">{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Quantum Multimodal Correlation Panel */}
            <div className="rounded-3xl border border-red-200 bg-gradient-to-br from-red-50/50 via-white to-orange-50/30 p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-red-100 text-[#E74C3C]">
                    <Atom className="w-5 h-5 animate-spin" style={{ animationDuration: '12s' }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      Quantum Multimodal Diagnostic Alignment
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      {analysisResult.quantumDiagnosticMetrics.circuitModel}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onOpenQuantumModal}
                  className="text-xs font-bold text-[#E74C3C] hover:underline cursor-pointer"
                >
                  Open Quantum Studio →
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white border border-red-100">
                  <span className="text-[10px] font-bold uppercase text-gray-400">Qubits</span>
                  <p className="text-base font-mono font-black text-[#E74C3C]">
                    {analysisResult.quantumDiagnosticMetrics.qubitsUsed}Q
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-red-100">
                  <span className="text-[10px] font-bold uppercase text-gray-400">Correlation</span>
                  <p className="text-base font-mono font-black text-gray-900">
                    {analysisResult.quantumDiagnosticMetrics.featureCorrelationScore}%
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-red-100">
                  <span className="text-[10px] font-bold uppercase text-gray-400">Precision</span>
                  <p className="text-[11px] font-bold text-green-700 mt-0.5 leading-tight">
                    {analysisResult.quantumDiagnosticMetrics.diagnosticConfidenceGain}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Medical Report Biomarkers & Correlation */}
          <div className="lg:col-span-6 space-y-6">
            {analysisResult.reportAnalysis && analysisResult.reportAnalysis.analyzed && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#E74C3C] flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#E74C3C]" />
                    Medical Report & Biomarker Analysis
                  </h3>
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    {analysisResult.reportAnalysis.documentTypes[0] || 'Clinical Report'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  {analysisResult.reportAnalysis.summary}
                </p>

                {/* Extracted Biomarkers */}
                {analysisResult.reportAnalysis.extractedBiomarkers.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Extracted Lab Values & Clinical Metrics
                    </h4>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                      {analysisResult.reportAnalysis.extractedBiomarkers.map((bio, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-2xl border border-slate-200 bg-white flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900">{bio.name}</span>
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                  bio.status === 'normal'
                                    ? 'bg-green-100 text-green-800'
                                    : bio.status === 'critical'
                                    ? 'bg-red-100 text-[#E74C3C]'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {bio.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500">
                              Reference: {bio.referenceRange || 'Standard clinical range'}
                            </p>
                            {bio.note && (
                              <p className="text-[11px] text-slate-600 mt-1">{bio.note}</p>
                            )}
                          </div>
                          <span className="font-mono font-bold text-sm text-slate-900 flex-shrink-0">
                            {bio.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Report Key Highlights */}
                {analysisResult.reportAnalysis.keyHighlights.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Report Highlights
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200">
                      {analysisResult.reportAnalysis.keyHighlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#E74C3C] font-black text-base leading-none select-none">•</span>
                          <span className="leading-snug">{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Integrated Clinical Correlation & Next Steps */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-[#E74C3C] flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#E74C3C]" />
                Integrated Clinical Synthesis & Next Steps
              </h3>

              <div className="p-4 rounded-2xl bg-red-50/40 border border-red-100 text-xs sm:text-sm text-slate-800 leading-relaxed">
                {analysisResult.integratedCorrelation}
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Recommended Physician Follow-Up Actions
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  {analysisResult.recommendedNextSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#E74C3C] font-black text-base leading-none select-none">•</span>
                      <span className="leading-snug">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Medical Disclaimer */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-2.5 text-xs text-slate-500 shadow-2xs">
              <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">{analysisResult.clinicalDisclaimer}</p>
            </div>
          </div>
        </div>

        {/* Zoomed X-Ray Inspection Modal */}
        {zoomedXray && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setZoomedXray(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-gray-950 rounded-3xl border border-gray-800 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800 text-white">
                <div>
                  <p className="text-sm font-bold">{zoomedXray.name}</p>
                  <p className="text-xs text-gray-400">{zoomedXray.xrayRegion}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setInvertRadiology((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                      invertRadiology
                        ? 'bg-[#E74C3C] text-white border-[#E74C3C]'
                        : 'bg-gray-900 text-gray-300 border-gray-700 hover:bg-gray-800'
                    }`}
                  >
                    <Contrast className="w-3.5 h-3.5" />
                    <span>Invert Tone</span>
                  </button>
                  <button
                    onClick={() => setZoomedXray(null)}
                    className="p-1.5 rounded-full bg-gray-800 hover:bg-gray-700 text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 flex items-center justify-center bg-black max-h-[75vh]">
                <img
                  src={zoomedXray.previewUrl}
                  alt={zoomedXray.name}
                  className={`max-h-[70vh] w-auto object-contain transition-all ${invertRadiology ? 'invert' : ''}`}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Upload & Intake Workspace View
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Header & Back Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <button
            id="records-back-home-btn"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#E74C3C] transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Medicine & Symptom Scan</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#E74C3C] tracking-tight flex items-center gap-2.5">
            <ScanLine className="w-7 h-7 text-[#E74C3C]" />
            Patient X-Rays & Medical Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Dedicated clinical upload portal for radiology X-ray scans, laboratory PDFs, and diagnostic reports
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3.5 py-2 rounded-2xl shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-[#E74C3C]" />
          <span>Stateless Processing · Zero Server Retention</span>
        </div>
      </div>

      {/* Patient Context Strip (Optional) */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-bold text-[#E74C3C] flex items-center gap-2">
            <User className="w-4 h-4 text-[#E74C3C]" />
            Patient Clinical Context (Optional)
          </h2>
          <span className="text-[11px] text-slate-400 font-medium">
            Helps correlate radiology & lab findings
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-4">
            <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
              Patient ID / Reference
            </label>
            <input
              id="patient-ref-input"
              type="text"
              value={patientRef}
              onChange={(e) => setPatientRef(e.target.value)}
              placeholder="e.g., PT-2048 or Initials"
              className="w-full px-3.5 py-2.5 bg-white text-slate-800 text-sm rounded-xl border border-slate-200 focus:border-[#E74C3C] focus:outline-none focus:ring-2 focus:ring-red-500/10"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
              Age
            </label>
            <input
              id="patient-age-input"
              type="text"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g., 45"
              className="w-full px-3.5 py-2.5 bg-white text-slate-800 text-sm rounded-xl border border-slate-200 focus:border-[#E74C3C] focus:outline-none focus:ring-2 focus:ring-red-500/10"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
              Sex
            </label>
            <select
              id="patient-sex-select"
              value={sex}
              onChange={(e) => setSex(e.target.value)}
              className="w-full px-3 py-2.5 bg-white text-slate-800 text-sm rounded-xl border border-slate-200 focus:border-[#E74C3C] focus:outline-none focus:ring-2 focus:ring-red-500/10"
            >
              <option value="">Select</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="sm:col-span-4">
            <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
              Symptoms / Clinical Question
            </label>
            <input
              id="patient-clinical-notes-input"
              type="text"
              value={clinicalNotes}
              onChange={(e) => setClinicalNotes(e.target.value)}
              placeholder="e.g., Persistent cough, wrist pain post-fall..."
              className="w-full px-3.5 py-2.5 bg-white text-slate-800 text-sm rounded-xl border border-slate-200 focus:border-[#E74C3C] focus:outline-none focus:ring-2 focus:ring-red-500/10"
            />
          </div>
        </div>
      </section>

      {/* Two Separate Upload Sections Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT SECTION: Patient X-Rays Upload */}
        <section className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
              <ScanLine className="w-5 h-5 text-[#E74C3C]" />
              1. Upload Patient X-Ray Scans
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              PNG, JPEG, WebP
            </span>
          </div>

          <div
            id="xray-upload-dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setXrayDragOver(true);
            }}
            onDragLeave={() => setXrayDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setXrayDragOver(false);
              handleXrayUpload(e.dataTransfer.files);
            }}
            className={`rounded-3xl border-2 p-6 text-center transition-all bg-white min-h-[240px] flex flex-col items-center justify-center ${
              xrayDragOver
                ? 'border-[#E74C3C] bg-red-50/40 scale-[1.01]'
                : 'border-dashed border-red-200 hover:border-[#E74C3C]'
            }`}
          >
            <input
              ref={xrayInputRef}
              id="xray-file-input"
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => {
                handleXrayUpload(e.target.files);
                e.target.value = '';
              }}
              className="hidden"
            />

            <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#E74C3C] flex items-center justify-center border border-red-100 mb-3">
              <ImageIcon className="w-7 h-7" />
            </div>
            <p className="text-sm font-bold text-gray-800">
              Drag & drop patient X-ray images here
            </p>
            <p className="text-xs text-gray-500 mt-1 max-w-xs">
              Supports Chest, Orthopedic, Spine, Dental, and Trauma radiographs (multiple views allowed)
            </p>

            <button
              id="upload-xray-btn"
              type="button"
              onClick={() => xrayInputRef.current?.click()}
              className="mt-4 cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] rounded-xl shadow-sm transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>Upload X-Ray</span>
            </button>
          </div>

          {/* Uploaded X-Rays Preview List */}
          {xrayFiles.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                <span>Uploaded X-Ray Scans ({xrayFiles.length})</span>
                <button
                  onClick={() => setXrayFiles([])}
                  className="text-[#E74C3C] hover:underline cursor-pointer"
                >
                  Clear all X-rays
                </button>
              </div>
              <div className="space-y-2.5">
                {xrayFiles.map((xray) => (
                  <div
                    key={xray.id}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3"
                  >
                    <div
                      onClick={() => setZoomedXray(xray)}
                      className="w-16 h-16 rounded-xl bg-slate-950 overflow-hidden flex-shrink-0 border border-slate-300 cursor-pointer relative group"
                    >
                      <img
                        src={xray.previewUrl}
                        alt={xray.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-slate-900 truncate">{xray.name}</p>
                        <span className="text-[10px] font-mono text-slate-500 flex-shrink-0">
                          {formatFileSize(xray.size)}
                        </span>
                      </div>
                      <select
                        value={xray.xrayRegion}
                        onChange={(e) =>
                          setXrayFiles((prev) =>
                            prev.map((item) =>
                              item.id === xray.id ? { ...item, xrayRegion: e.target.value } : item
                            )
                          )
                        }
                        className="w-full px-2.5 py-1.5 bg-white text-xs font-semibold text-slate-700 rounded-lg border border-slate-300 focus:outline-none focus:border-[#E74C3C]"
                      >
                        {XRAY_REGIONS.map((region) => (
                          <option key={region} value={region}>
                            Region: {region}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      onClick={() => setXrayFiles((prev) => prev.filter((item) => item.id !== xray.id))}
                      className="p-1.5 text-slate-400 hover:text-[#E74C3C] rounded-lg transition-colors cursor-pointer"
                      title="Remove X-ray"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT SECTION: Patient Medical Reports Upload */}
        <section className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-[#E74C3C] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#E74C3C]" />
              2. Upload Medical & Lab Reports
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              PDF, Scanned Image, TXT/CSV
            </span>
          </div>

          <div
            id="report-upload-dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setReportDragOver(true);
            }}
            onDragLeave={() => setReportDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setReportDragOver(false);
              handleReportUpload(e.dataTransfer.files);
            }}
            className={`rounded-3xl border-2 p-6 text-center transition-all bg-white min-h-[240px] flex flex-col items-center justify-center ${
              reportDragOver
                ? 'border-[#E74C3C] bg-red-50/40 scale-[1.01]'
                : 'border-dashed border-red-200 hover:border-[#E74C3C]'
            }`}
          >
            <input
              ref={reportInputRef}
              id="report-file-input"
              type="file"
              accept=".pdf,application/pdf,image/*,.txt,.csv,text/plain"
              multiple
              onChange={(e) => {
                handleReportUpload(e.target.files);
                e.target.value = '';
              }}
              className="hidden"
            />

            <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#E74C3C] flex items-center justify-center border border-red-100 mb-3">
              <FileSpreadsheet className="w-7 h-7" />
            </div>
            <p className="text-sm font-bold text-gray-800">
              Drag & drop medical reports or lab PDFs here
            </p>
            <p className="text-xs text-gray-500 mt-1 max-w-xs">
              Supports CBC blood panels, metabolic labs, discharge summaries, biopsy PDFs, or report photos
            </p>

            <button
              id="upload-report-btn"
              type="button"
              onClick={() => reportInputRef.current?.click()}
              className="mt-4 cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#E74C3C] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] rounded-xl shadow-sm transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Medical Report</span>
            </button>
          </div>

          {/* Uploaded Medical Reports List */}
          {reportFiles.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                <span>Uploaded Reports ({reportFiles.length})</span>
                <button
                  onClick={() => setReportFiles([])}
                  className="text-[#E74C3C] hover:underline cursor-pointer"
                >
                  Clear all reports
                </button>
              </div>
              <div className="space-y-2">
                {reportFiles.map((rep) => {
                  const isPdf = rep.mimeType === 'application/pdf';
                  return (
                    <div
                      key={rep.id}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg border flex-shrink-0 ${
                            isPdf
                              ? 'bg-red-100 text-[#E74C3C] border-red-200'
                              : rep.previewUrl
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          {isPdf ? 'PDF' : rep.previewUrl ? 'IMG' : 'TXT'}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">{rep.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono">
                            {formatFileSize(rep.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setReportFiles((prev) => prev.filter((item) => item.id !== rep.id))}
                        className="p-1.5 text-slate-400 hover:text-[#E74C3C] rounded-lg transition-colors cursor-pointer"
                        title="Remove report"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional Direct Report Text Input */}
          <div className="space-y-1.5">
            <label
              htmlFor="pasted-report-textarea"
              className="block text-xs font-bold text-gray-700"
            >
              Or Paste Lab Values / Clinical Report Text:
            </label>
            <textarea
              id="pasted-report-textarea"
              rows={3}
              value={pastedReportText}
              onChange={(e) => {
                setPastedReportText(e.target.value);
                setErrorMsg(null);
              }}
              placeholder="Paste lab test numbers or physician summary (e.g., WBC: 14.2 x10^9/L, CRP: 48 mg/L, SpO2: 93%)..."
              className="w-full p-3.5 bg-white text-gray-800 placeholder-gray-400 text-xs sm:text-sm rounded-2xl border-2 border-[#E74C3C] focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all resize-none"
            />
          </div>
        </section>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div
          id="patient-records-error-msg"
          className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#E74C3C]"
        >
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Primary Analyze Action */}
      <div className="max-w-2xl mx-auto space-y-2.5 pt-2">
        <button
          id="analyze-patient-records-btn"
          onClick={handleAnalyzeRecords}
          disabled={isAnalyzing}
          className="w-full cursor-pointer py-4 px-6 rounded-2xl font-bold text-base sm:text-lg text-white bg-gradient-to-r from-[#E74C3C] via-[#DC2626] to-[#C0392B] hover:from-[#d94131] hover:to-[#a93226] shadow-lg shadow-red-500/20 hover:shadow-red-500/30 active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-60"
        >
          {isAnalyzing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Analyzing X-Ray Scans & Medical Reports with AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Analyze Patient X-Rays & Medical Reports</span>
            </>
          )}
        </button>
        <p className="text-center text-[11px] text-gray-500">
          Analyzes radiology images alongside blood/lab PDFs to highlight abnormal biomarkers and clinical correlations.
        </p>
      </div>

      {/* Zoomed X-Ray Inspection Modal (before analysis) */}
      {zoomedXray && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedXray(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-gray-950 rounded-3xl border border-gray-800 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800 text-white">
              <div>
                <p className="text-sm font-bold">{zoomedXray.name}</p>
                <p className="text-xs text-gray-400">{zoomedXray.xrayRegion}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setInvertRadiology((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    invertRadiology
                      ? 'bg-[#E74C3C] text-white border-[#E74C3C]'
                      : 'bg-gray-900 text-gray-300 border-gray-700 hover:bg-gray-800'
                  }`}
                >
                  <Contrast className="w-3.5 h-3.5" />
                  <span>Invert Tone</span>
                </button>
                <button
                  onClick={() => setZoomedXray(null)}
                  className="p-1.5 rounded-full bg-gray-800 hover:bg-gray-700 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4 flex items-center justify-center bg-black max-h-[75vh]">
              <img
                src={zoomedXray.previewUrl}
                alt={zoomedXray.name}
                className={`max-h-[70vh] w-auto object-contain transition-all ${invertRadiology ? 'invert' : ''}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
