export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  brandNames: string[];
  category: string;
  description: string;
  indications: string[];
  standardDosage: string;
  contraindications: string[];
  sideEffects: string[];
  verifiedImageUrl: string;
  additionalImages?: string[];
  shape: string;
  color: string;
  imprint: string;
  manufacturer: string;
  packagingDetails: {
    blisterType: string;
    securitySealDescription: string;
    batchNumberFormat: string;
    expiryFormat: string;
  };
  genuineMarkers: string[];
  counterfeitWarnings: string[];
  quantumAffinityIndex?: number;
  isVeterinary?: boolean;
  targetSpecies?: string[];
  withdrawalPeriod?: string;
  speciesSafetyNotes?: string[];
  isInjection?: boolean;
  administrationRoute?: string;
  diseaseGroup?: string;
  dataSource?: string;
  sourceCitations?: { title?: string; url: string }[];
}

export interface AuthenticityFactor {
  id: string;
  label: string;
  status: 'passed' | 'failed' | 'warning';
  detail: string;
  confidence: number;
}

export interface AuthenticityCheckResult {
  status: 'genuine' | 'fake' | 'suspicious';
  authenticityScore: number; // 0 to 100
  verdictTitle: string;
  summary: string;
  factors: AuthenticityFactor[];
  verifiedReference?: Medicine;
  recommendation: string;
}

export interface DrugRecognitionResult {
  recognized: boolean;
  detectedName: string;
  genericName: string;
  confidence: number;
  imprintTextDetected?: string;
  shapeDetected?: string;
  colorDetected?: string;
  manufacturerDetected?: string;
  notes: string;
}

export interface SuggestedMedicine {
  id: string;
  name: string;
  genericName: string;
  matchingSymptom: string;
  rationale: string;
  typicalDosage: string;
  precautions: string[];
  bulletPoints: string[];
  imageUrl: string;
}

export interface AnalysisResponse {
  analysisId: string;
  timestamp: string;
  hasPhoto: boolean;
  hasSymptoms: boolean;
  drugRecognition?: DrugRecognitionResult;
  authenticityCheck?: AuthenticityCheckResult;
  suggestedPhotos: {
    id: string;
    name: string;
    genericName: string;
    imageUrl: string;
    batchExample: string;
    verificationBadge: string;
  }[];
  suggestedMedicines: SuggestedMedicine[];
  clinicalDisclaimer: string;
  quantumOptimizationPreview?: {
    formulationId: string;
    energyState: number;
    qubitCount: number;
    molecularAffinityScore: number;
    optimizationDelta: string;
    routeEfficiencyGain: string;
  };
}

export interface QuantumOptimizationJob {
  compoundId: string;
  compoundName: string;
  targetReceptor: string;
  qubitsAllocated: number;
  iterations: number;
  simulatedAnnealingTemp: number;
  groundStateEnergy: number; // in kcal/mol
  bindingAffinityScore: number; // 0 - 100
  stabilityIndex: number;
  solubilityImprovementPercent: number;
  status: 'idle' | 'running' | 'completed';
}

export interface UploadedMedicalFile {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  category: 'xray' | 'report';
  base64Data: string;
  previewUrl?: string;
  textContent?: string;
  xrayRegion?: string;
}

export interface ExtractedBiomarker {
  name: string;
  value: string;
  referenceRange: string;
  status: 'normal' | 'abnormal' | 'critical';
  note: string;
}

export interface PatientRecordsAnalysisResponse {
  analysisId: string;
  timestamp: string;
  patientSummary: {
    patientRef?: string;
    age?: string;
    sex?: string;
    clinicalNotes?: string;
  };
  triageLevel: 'normal' | 'attention' | 'urgent';
  triageSummary: string;
  xrayAnalysis?: {
    analyzed: boolean;
    modalityAndRegion: string;
    imageQuality: string;
    keyFindings: string[];
    potentialImpressions: string[];
    confidence: number;
  };
  reportAnalysis?: {
    analyzed: boolean;
    documentTypes: string[];
    summary: string;
    extractedBiomarkers: ExtractedBiomarker[];
    keyHighlights: string[];
  };
  integratedCorrelation: string;
  recommendedNextSteps: string[];
  quantumDiagnosticMetrics: {
    circuitModel: string;
    qubitsUsed: number;
    featureCorrelationScore: number;
    diagnosticConfidenceGain: string;
  };
  clinicalDisclaimer: string;
}

