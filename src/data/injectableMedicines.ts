import { Medicine } from '../types';

export const INJECTION_DISEASE_GROUPS = [
  'All Diseases',
  'Infections & Sepsis',
  'Emergency & Trauma',
  'Diabetes & Metabolic',
  'Heart, Stroke & Clots',
  'Pain, Nausea & Surgery',
  'Autoimmune & Oncology',
  'Vaccines, Vitamins & Hormones'
] as const;

const IMG_VIAL = 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80';
const IMG_PEN = 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80';
const IMG_AMP = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80';

function makeInjection(
  partial: Omit<
    Medicine,
    'packagingDetails' | 'genuineMarkers' | 'counterfeitWarnings' | 'quantumAffinityIndex' | 'isInjection'
  > & {
    packagingDetails?: Medicine['packagingDetails'];
    genuineMarkers?: string[];
    counterfeitWarnings?: string[];
    quantumAffinityIndex?: number;
  }
): Medicine {
  return {
    ...partial,
    isInjection: true,
    dataSource: partial.dataSource || 'MediScan Injectable Formulary',
    packagingDetails: partial.packagingDetails || {
      blisterType: 'Sterile USP Type I borosilicate glass vial, ampoule, or pre-filled autoinjector pen',
      securitySealDescription: 'Aluminum flip-off tamper-evident cap with laser-serialized GS1 lot code',
      batchNumberFormat: 'LOT: [A-Z0-9]{6,8}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: partial.genuineMarkers || [
      'Flip-off aluminum crimp seal intact with crisp batch & expiry date printed on vial label',
      'Clear particulate-free sterile solution (or uniform lyophilized cake prior to reconstitution)',
      'Exact route specification (IV / IM / SC) boldly printed on primary container'
    ],
    counterfeitWarnings: partial.counterfeitWarnings || [
      'Cloudy solution, floating crystals, or discoloration not specified on official insert',
      'Loose aluminum crimp cap, scratched glass, or misaligned adhesive label',
      'Missing cold-chain verification or smudged batch number'
    ],
    quantumAffinityIndex: partial.quantumAffinityIndex ?? 95.1
  };
}

export const INJECTABLE_MEDICINES: Medicine[] = [
  // ==========================================
  // 1. INFECTIONS & SEPSIS
  // ==========================================
  makeInjection({
    id: 'inj-ceftriaxone-1g',
    name: 'Ceftriaxone Injection 1g (Rocephin)',
    genericName: 'Ceftriaxone Sodium',
    brandNames: ['Rocephin', 'Monocef', 'Cefaxone'],
    category: 'Third-Generation Cephalosporin Injection',
    diseaseGroup: 'Infections & Sepsis',
    administrationRoute: 'IV / IM',
    description:
      'Broad-spectrum bactericidal cephalosporin penetrating CSF and tissues; cornerstone therapy for bacterial meningitis, sepsis, pneumonia, typhoid fever, and gonorrhea.',
    indications: [
      'Bacterial meningitis',
      'Sepsis & bacteremia',
      'Community & hospital pneumonia',
      'Typhoid fever',
      'Complicated UTI / Pyelonephritis',
      'Gonorrhea'
    ],
    standardDosage: 'Adults: 1g to 2g IV or deep IM every 24 hours (up to 2g every 12h for bacterial meningitis).',
    contraindications: [
      'Severe cephalosporin anaphylaxis',
      'Neonates with hyperbilirubinemia or receiving calcium-containing IV fluids'
    ],
    sideEffects: ['Injection site pain (IM)', 'Mild diarrhea', 'Biliary sludging (rare)', 'Rash'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Sterile lyophilized powder vial for reconstitution',
    color: 'White to yellowish-orange crystalline powder',
    imprint: 'CEFTRIAXONE 1g IV/IM sterile flip-off cap',
    manufacturer: 'Roche / Lupin / Aristo'
  }),
  makeInjection({
    id: 'inj-piperacillin-tazobactam',
    name: 'Zosyn 4.5g IV (Piperacillin / Tazobactam)',
    genericName: 'Piperacillin Sodium / Tazobactam Sodium',
    brandNames: ['Zosyn', 'Tazocin', 'Piptaz'],
    category: 'Extended-Spectrum Penicillin + Beta-Lactamase Inhibitor',
    diseaseGroup: 'Infections & Sepsis',
    administrationRoute: 'IV (Intravenous Infusion)',
    description:
      'Hospital broad-spectrum IV antibiotic covering Gram-positive, Gram-negative (including Pseudomonas aeruginosa), and anaerobic pathogens in severe intra-abdominal and septic shock.',
    indications: [
      'Septic shock / Sepsis',
      'Intra-abdominal abscess & peritonitis',
      'Nosocomial pneumonia',
      'Febrile neutropenia',
      'Diabetic foot infection'
    ],
    standardDosage: 'Adults: 3.375g or 4.5g IV infusion over 30 minutes every 6 hours.',
    contraindications: ['History of anaphylaxis to penicillins, cephalosporins, or beta-lactamase inhibitors'],
    sideEffects: ['Diarrhea', 'Nausea', 'Phlebitis at IV site', 'Monitor renal function with vancomycin'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Single-dose sterile glass infusion vial',
    color: 'White lyophilized cake -> clear solution',
    imprint: 'ZOSYN 4.5 g IV ONLY',
    manufacturer: 'Pfizer / Wyeth'
  }),
  makeInjection({
    id: 'inj-meropenem-1g',
    name: 'Merrem 1g IV (Meropenem)',
    genericName: 'Meropenem',
    brandNames: ['Merrem', 'Meronem'],
    category: 'Carbapenem Antibiotic Injection',
    diseaseGroup: 'Infections & Sepsis',
    administrationRoute: 'IV (Intravenous)',
    description:
      'Ultra-broad-spectrum carbapenem reserved for multidrug-resistant (ESBL) Gram-negative sepsis, CNS meningitis, and ICU-acquired infections.',
    indications: [
      'ESBL multidrug-resistant sepsis',
      'Bacterial meningitis',
      'Complicated intra-abdominal infection',
      'Hospital-acquired pneumonia'
    ],
    standardDosage: '500mg to 1g IV every 8 hours (2g IV every 8h for meningitis).',
    contraindications: ['Carbapenem hypersensitivity', 'Concurrent valproic acid (lowers seizure threshold)'],
    sideEffects: ['Headache', 'Nausea', 'Injection site inflammation', 'Rare seizures'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Sterile powder glass vial',
    color: 'White to pale yellow powder',
    imprint: 'MERREM 1 g IV',
    manufacturer: 'Pfizer / AstraZeneca'
  }),
  makeInjection({
    id: 'inj-vancomycin-1g',
    name: 'Vancomycin 1g IV Injection',
    genericName: 'Vancomycin Hydrochloride',
    brandNames: ['Vancocin', 'Vancoled'],
    category: 'Glycopeptide Antibiotic Injection',
    diseaseGroup: 'Infections & Sepsis',
    administrationRoute: 'IV (Slow Infusion)',
    description:
      'Primary intravenous antibiotic for MRSA (Methicillin-Resistant Staphylococcus aureus) bacteremia, endocarditis, osteomyelitis, and bacterial meningitis.',
    indications: [
      'MRSA bacteremia & sepsis',
      'Infective endocarditis',
      'Osteomyelitis',
      'MRSA pneumonia',
      'Prosthetic joint infection'
    ],
    standardDosage: '15 to 20 mg/kg IV infused slowly over 60-120 minutes every 8-12 hours guided by trough/AUC levels.',
    contraindications: ['Known vancomycin hypersensitivity'],
    sideEffects: ['Vancomycin flushing syndrome if infused too fast', 'Nephrotoxicity', 'Ototoxicity'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Sterile IV vial',
    color: 'Clear solution after reconstitution',
    imprint: 'VANCOMYCIN 1 g IV INFUSION',
    manufacturer: 'Baxter / Hospira'
  }),
  makeInjection({
    id: 'inj-remdesivir-100',
    name: 'Veklury 100mg IV (Remdesivir)',
    genericName: 'Remdesivir',
    brandNames: ['Veklury'],
    category: 'Antiviral Nucleotide Prodrug Injection',
    diseaseGroup: 'Infections & Sepsis',
    administrationRoute: 'IV (Intravenous Infusion)',
    description:
      'RNA-dependent RNA polymerase inhibitor used in hospitalized or high-risk COVID-19 patients to suppress SARS-CoV-2 viral replication.',
    indications: ['Severe COVID-19 pneumonia', 'High-risk early COVID-19'],
    standardDosage: '200mg IV loading dose on Day 1, followed by 100mg IV once daily for 3 to 5 days.',
    contraindications: ['Known hypersensitivity to remdesivir'],
    sideEffects: ['Elevated hepatic transaminases', 'Infusion reaction', 'Nausea'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Single-dose sterile vial',
    color: 'Clear colorless to pale yellow solution',
    imprint: 'VEKLURY 100mg / GILEAD',
    manufacturer: 'Gilead Sciences'
  }),
  makeInjection({
    id: 'inj-artesunate-60',
    name: 'Artesunate 60mg IV (Severe Malaria)',
    genericName: 'Artesunate',
    brandNames: ['Amivas', 'Falcigo', 'Artesun'],
    category: 'Antimalarial Artemisinin Injection',
    diseaseGroup: 'Infections & Sepsis',
    administrationRoute: 'IV / IM',
    description:
      'WHO first-line life-saving intravenous treatment for severe Plasmodium falciparum malaria and cerebral malaria.',
    indications: ['Severe falciparum malaria', 'Cerebral malaria'],
    standardDosage: '2.4 mg/kg IV at 0, 12, and 24 hours, then once daily until oral therapy is tolerated.',
    contraindications: ['Known severe artemisinin allergy'],
    sideEffects: ['Post-artesunate delayed hemolysis (monitor CBC weekly for 4 weeks)', 'Dizziness'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Dual-vial powder + sodium bicarbonate solvent kit',
    color: 'White crystalline powder',
    imprint: 'ARTESUNATE 60mg IV/IM',
    manufacturer: 'Amivas / Guilin Pharma'
  }),

  // ==========================================
  // 2. EMERGENCY & TRAUMA
  // ==========================================
  makeInjection({
    id: 'inj-epinephrine-03',
    name: 'EpiPen 0.3mg / Epinephrine 1mg/mL',
    genericName: 'Epinephrine (Adrenaline)',
    brandNames: ['EpiPen', 'Auvi-Q', 'Adrenalin'],
    category: 'Emergency Sympathomimetic / Vasopressor',
    diseaseGroup: 'Emergency & Trauma',
    administrationRoute: 'IM (Anterolateral Thigh) / IV (Code)',
    description:
      'First-line emergency life-saving injection reversing anaphylactic shock, airway edema, severe asthma arrest, and cardiac arrest.',
    indications: [
      'Anaphylaxis & severe allergic shock',
      'Cardiac arrest (ACLS IV)',
      'Refractory septic shock',
      'Severe acute bronchospasm'
    ],
    standardDosage: 'Anaphylaxis: 0.3mg IM into outer mid-thigh (0.15mg for children 15-30kg); repeat in 5-15 min if needed.',
    contraindications: ['No absolute contraindications in life-threatening anaphylaxis or cardiac arrest'],
    sideEffects: ['Palpitations', 'Tachycardia', 'Tremor', 'Anxiety', 'Transient hypertension'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Spring-loaded autoinjector pen or 1mg/mL ampoule',
    color: 'Orange safety cap / Clear solution',
    imprint: 'EpiPen 0.3 mg / Viatris',
    manufacturer: 'Viatris / Mylan'
  }),
  makeInjection({
    id: 'inj-naloxone-04',
    name: 'Narcan / Naloxone 0.4mg/mL Injection',
    genericName: 'Naloxone Hydrochloride',
    brandNames: ['Narcan', 'Zimhi', 'Evzio'],
    category: 'Opioid Antagonist Antidote',
    diseaseGroup: 'Emergency & Trauma',
    administrationRoute: 'IV / IM / SC',
    description:
      'Competitive mu-opioid receptor antagonist rapidly reversing life-threatening respiratory depression and coma from opioid overdose.',
    indications: ['Opioid overdose', 'Fentanyl / heroin toxicity', 'Post-anesthesia opioid reversal'],
    standardDosage: '0.4mg to 2mg IV/IM every 2 to 3 minutes until spontaneous respirations resume.',
    contraindications: ['Known hypersensitivity to naloxone'],
    sideEffects: ['Acute opioid withdrawal symptoms (agitation, vomiting, tachycardia)'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Pre-filled syringe or 1mL vial',
    color: 'Clear colorless solution',
    imprint: 'NALOXONE HCl 0.4 mg/mL',
    manufacturer: 'Hospira / Emergent'
  }),
  makeInjection({
    id: 'inj-txa-1000',
    name: 'Tranexamic Acid (TXA) 1000mg IV',
    genericName: 'Tranexamic Acid',
    brandNames: ['Cyklokapron', 'Pause', 'Lysteda'],
    category: 'Antifibrinolytic Hemostatic Injection',
    diseaseGroup: 'Emergency & Trauma',
    administrationRoute: 'IV (Slow Intravenous)',
    description:
      'Inhibits plasminogen activation to stabilize blood clots and dramatically reduce mortality in severe trauma hemorrhage and postpartum bleeding.',
    indications: [
      'Severe trauma hemorrhage',
      'Postpartum hemorrhage (PPH)',
      'Major orthopedic / cardiac surgical bleeding'
    ],
    standardDosage: '1000mg IV over 10 minutes within 3 hours of injury/bleeding onset, followed by 1g over 8 hours.',
    contraindications: ['Active thromboembolic disease', 'Subarachnoid hemorrhage'],
    sideEffects: ['Hypotension if infused too rapidly', 'Nausea', 'Rare thrombosis'],
    verifiedImageUrl: IMG_VIAL,
    shape: '10mL sterile glass ampoule or vial',
    color: 'Clear colorless solution',
    imprint: 'TXA 100 mg/mL IV',
    manufacturer: 'Pfizer / Pharmacia'
  }),
  makeInjection({
    id: 'inj-atropine-1mg',
    name: 'Atropine Sulfate 1mg IV Injection',
    genericName: 'Atropine Sulfate',
    brandNames: ['AtroPen'],
    category: 'Emergency Anticholinergic Injection',
    diseaseGroup: 'Emergency & Trauma',
    administrationRoute: 'IV / IM',
    description:
      'Muscarinic antagonist accelerating sinus node conduction in symptomatic bradycardia and serving as the primary antidote for organophosphate pesticide poisoning.',
    indications: [
      'Symptomatic bradycardia',
      'Organophosphate / nerve agent poisoning',
      'Mushroom muscarinic toxicity'
    ],
    standardDosage: 'Bradycardia: 1mg IV bolus every 3-5 min (max 3mg). Poisoning: 2-5mg IV repeated until secretions dry.',
    contraindications: ['None in acute emergency bradycardia or cholinergic crisis'],
    sideEffects: ['Dry mouth', 'Blurred vision', 'Tachycardia', 'Urinary retention'],
    verifiedImageUrl: IMG_AMP,
    shape: 'Pre-filled emergency syringe / vial',
    color: 'Clear sterile solution',
    imprint: 'ATROPINE 0.1 mg/mL',
    manufacturer: 'Hospira / Pfizer'
  }),
  makeInjection({
    id: 'inj-magnesium-sulfate',
    name: 'Magnesium Sulfate 50% IV Injection',
    genericName: 'Magnesium Sulfate Heptahydrate',
    brandNames: ['MagSul'],
    category: 'Anticonvulsant / Electrolyte Injection',
    diseaseGroup: 'Emergency & Trauma',
    administrationRoute: 'IV / IM',
    description:
      'Gold-standard emergency neuroprotective therapy preventing eclamptic seizures in pregnancy, terminating Torsades de Pointes, and treating severe acute asthma.',
    indications: [
      'Eclampsia & Severe Pre-eclampsia',
      'Torsades de Pointes arrhythmia',
      'Life-threatening status asthmaticus',
      'Severe hypomagnesemia'
    ],
    standardDosage: 'Eclampsia: 4g - 6g IV loading over 20 min, followed by 1g - 2g/hr maintenance infusion.',
    contraindications: ['Heart block', 'Myasthenia gravis', 'Severe renal failure without monitoring'],
    sideEffects: ['Warm flushing', 'Loss of deep tendon reflexes if toxic (antidote: Calcium Gluconate)'],
    verifiedImageUrl: IMG_VIAL,
    shape: '10mL / 50mL IV infusion vial',
    color: 'Clear colorless solution',
    imprint: 'MAGNESIUM SULFATE 50%',
    manufacturer: 'Fresenius Kabi / Baxter'
  }),

  // ==========================================
  // 3. DIABETES & METABOLIC
  // ==========================================
  makeInjection({
    id: 'inj-insulin-glargine',
    name: 'Lantus SoloSTAR (Insulin Glargine)',
    genericName: 'Insulin Glargine 100 U/mL',
    brandNames: ['Lantus', 'Toujeo', 'Basaglar'],
    category: 'Long-Acting Basal Insulin Injection',
    diseaseGroup: 'Diabetes & Metabolic',
    administrationRoute: 'SC (Subcutaneous)',
    description:
      '24-hour steady basal insulin controlling fasting blood glucose across Type 1 and Type 2 diabetes without sharp peak hypoglycemia.',
    indications: ['Type 1 Diabetes Mellitus', 'Type 2 Diabetes Mellitus'],
    standardDosage: 'Subcutaneous injection once daily at the same time each day; dose individualized.',
    contraindications: ['During active hypoglycemia episodes'],
    sideEffects: ['Hypoglycemia', 'Injection site lipohypertrophy'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Pre-filled SoloSTAR subcutaneous pen',
    color: 'Clear colorless liquid',
    imprint: 'Lantus 100 U/mL Sanofi',
    manufacturer: 'Sanofi'
  }),
  makeInjection({
    id: 'inj-insulin-lispro',
    name: 'Humalog KwikPen (Insulin Lispro)',
    genericName: 'Insulin Lispro',
    brandNames: ['Humalog', 'Admelog', 'NovoLog (Aspart)'],
    category: 'Rapid-Acting Mealtime Insulin Injection',
    diseaseGroup: 'Diabetes & Metabolic',
    administrationRoute: 'SC (Subcutaneous) / IV (DKA Regular)',
    description:
      'Ultra-rapid insulin analog acting within 15 minutes to prevent post-meal blood sugar spikes in Type 1 and Type 2 diabetes.',
    indications: ['Postprandial hyperglycemia', 'Type 1 Diabetes', 'Type 2 Diabetes', 'Insulin pump therapy'],
    standardDosage: 'Inject SC 0 to 15 minutes before meals based on carbohydrate ratio and glucose reading.',
    contraindications: ['Hypoglycemia'],
    sideEffects: ['Hypoglycemia if meal delayed', 'Mild injection site redness'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Burgundy/blue pre-filled KwikPen',
    color: 'Clear colorless solution',
    imprint: 'HUMALOG 100 U/mL LILLY',
    manufacturer: 'Eli Lilly'
  }),
  makeInjection({
    id: 'inj-semaglutide-ozempic',
    name: 'Ozempic / Wegovy (Semaglutide Pen)',
    genericName: 'Semaglutide',
    brandNames: ['Ozempic', 'Wegovy'],
    category: 'Weekly GLP-1 Receptor Agonist Injection',
    diseaseGroup: 'Diabetes & Metabolic',
    administrationRoute: 'SC (Subcutaneous Once Weekly)',
    description:
      'Once-weekly incretin injection improving HbA1c, lowering cardiovascular events in Type 2 diabetes, and supporting chronic medical weight management.',
    indications: ['Type 2 Diabetes', 'Obesity & Chronic Weight Management', 'Cardiovascular risk reduction in T2D'],
    standardDosage: '0.25mg SC once weekly for 4 weeks, titrating to 0.5mg, 1mg, or 2mg weekly.',
    contraindications: ['Medullary Thyroid Carcinoma (MTC) or MEN 2 history', 'Pregnancy'],
    sideEffects: ['Nausea', 'Early satiety', 'Constipation', 'Mild reflux'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Pre-filled multi-dose FlexTouch pen',
    color: 'Clear solution in pen cartridge',
    imprint: 'OZEMPIC Novo Nordisk',
    manufacturer: 'Novo Nordisk'
  }),
  makeInjection({
    id: 'inj-tirzepatide-mounjaro',
    name: 'Mounjaro / Zepbound (Tirzepatide)',
    genericName: 'Tirzepatide',
    brandNames: ['Mounjaro', 'Zepbound'],
    category: 'Dual GIP / GLP-1 Agonist Injection',
    diseaseGroup: 'Diabetes & Metabolic',
    administrationRoute: 'SC (Subcutaneous Once Weekly)',
    description:
      'Dual-receptor incretin injection activating both GIP and GLP-1 receptors for robust glycemic control in Type 2 diabetes and weight reduction.',
    indications: ['Type 2 Diabetes Mellitus', 'Chronic Weight Management', 'Obstructive Sleep Apnea (Zepbound)'],
    standardDosage: '2.5mg SC once weekly for 4 weeks, then 5mg to 15mg once weekly as tolerated.',
    contraindications: ['Personal/family history of MTC or MEN 2', 'Known hypersensitivity'],
    sideEffects: ['Nausea', 'Diarrhea', 'Decreased appetite'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Single-dose autoinjector pen',
    color: 'Clear colorless solution',
    imprint: 'MOUNJARO LILLY',
    manufacturer: 'Eli Lilly'
  }),
  makeInjection({
    id: 'inj-glucagon-emergency',
    name: 'GlucaGen / Baqsimi (Glucagon Injection)',
    genericName: 'Glucagon Hydrochloride',
    brandNames: ['GlucaGen HypoKit', 'Gvoke'],
    category: 'Emergency Glycogenolytic Hormone',
    diseaseGroup: 'Diabetes & Metabolic',
    administrationRoute: 'IM / SC',
    description:
      'Rapidly stimulates hepatic glycogenolysis to restore blood glucose during severe insulin-induced hypoglycemia when the patient cannot swallow.',
    indications: ['Severe hypoglycemia / Insulin shock', 'Beta-blocker overdose (hospital IV)'],
    standardDosage: 'Adults & children >= 25kg: 1mg IM or SC; turn patient on side and summon emergency help.',
    contraindications: ['Pheochromocytoma', 'Insulinoma'],
    sideEffects: ['Nausea', 'Vomiting upon awakening', 'Transient tachycardia'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Pre-filled rescue pen or HypoKit syringe',
    color: 'Clear solution',
    imprint: 'GVOKE / GLUCAGEN 1mg',
    manufacturer: 'Novo Nordisk / Xeris'
  }),

  // ==========================================
  // 4. HEART, STROKE & CLOTS
  // ==========================================
  makeInjection({
    id: 'inj-enoxaparin-40',
    name: 'Lovenox 40mg/0.4mL (Enoxaparin)',
    genericName: 'Enoxaparin Sodium',
    brandNames: ['Lovenox', 'Clexane'],
    category: 'Low-Molecular-Weight Heparin (LMWH)',
    diseaseGroup: 'Heart, Stroke & Clots',
    administrationRoute: 'SC (Subcutaneous Abdomen)',
    description:
      'Anticoagulant injection preventing and treating deep vein thrombosis (DVT), pulmonary embolism (PE), and unstable angina / NSTEMI heart attacks.',
    indications: [
      'Deep Vein Thrombosis (DVT)',
      'Pulmonary Embolism (PE)',
      'Post-surgical clot prophylaxis',
      'Acute coronary syndrome (NSTEMI)'
    ],
    standardDosage: 'Prophylaxis: 40mg SC once daily. Treatment: 1 mg/kg SC every 12 hours.',
    contraindications: ['Active major bleeding', 'Heparin-induced thrombocytopenia (HIT)'],
    sideEffects: ['Injection site bruising', 'Bleeding risk', 'Mild thrombocytopenia'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Pre-filled graduated glass syringe with needle guard',
    color: 'Clear pale yellow solution',
    imprint: 'LOVENOX / CLEXANE 40mg',
    manufacturer: 'Sanofi'
  }),
  makeInjection({
    id: 'inj-alteplase-tpa',
    name: 'Activase (Alteplase tPA) IV',
    genericName: 'Alteplase (Tissue Plasminogen Activator)',
    brandNames: ['Activase', 'Actilyse'],
    category: 'Thrombolytic Clot-Buster Injection',
    diseaseGroup: 'Heart, Stroke & Clots',
    administrationRoute: 'IV (Intravenous Emergency)',
    description:
      'Recombinant fibrinolytic enzyme dissolving acute arterial thrombi in acute ischemic stroke (within 4.5h window), massive PE, and STEMI.',
    indications: [
      'Acute Ischemic Stroke',
      'Massive Pulmonary Embolism',
      'ST-Elevation Myocardial Infarction (STEMI)'
    ],
    standardDosage: 'Acute Stroke: 0.9 mg/kg IV (max 90mg) — 10% bolus over 1 min, 90% over 60 min after CT rules out bleed.',
    contraindications: ['Intracranial hemorrhage on head CT', 'Recent head trauma/surgery', 'Active internal bleeding'],
    sideEffects: ['Intracranial or systemic hemorrhage', 'Orolingual angioedema'],
    verifiedImageUrl: IMG_VIAL,
    shape: '50mg / 100mg sterile reconstitution vial',
    color: 'Clear solution',
    imprint: 'ACTIVASE 100mg GENENTECH',
    manufacturer: 'Genentech / Boehringer Ingelheim'
  }),
  makeInjection({
    id: 'inj-furosemide-iv',
    name: 'Lasix 20mg/2mL IV (Furosemide)',
    genericName: 'Furosemide',
    brandNames: ['Lasix IV'],
    category: 'Intravenous Loop Diuretic',
    diseaseGroup: 'Heart, Stroke & Clots',
    administrationRoute: 'IV / IM',
    description:
      'Rapidly relieves acute pulmonary edema (fluid in lungs) and decompensated congestive heart failure within 5-15 minutes of IV push.',
    indications: ['Acute pulmonary edema', 'Decompensated heart failure', 'Hypertensive fluid overload'],
    standardDosage: '20mg to 80mg IV slow push over 1-2 minutes; monitor urine output and potassium.',
    contraindications: ['Anuria', 'Severe hypokalemia', 'Sulfonamide anaphylaxis'],
    sideEffects: ['Hypokalemia', 'Hypotension', 'Ototoxicity with rapid high-dose push'],
    verifiedImageUrl: IMG_AMP,
    shape: 'Amber glass ampoule or vial',
    color: 'Clear colorless solution',
    imprint: 'FUROSEMIDE 10 mg/mL',
    manufacturer: 'Sanofi / Hospira'
  }),
  makeInjection({
    id: 'inj-amiodarone-iv',
    name: 'Amiodarone 150mg/3mL IV',
    genericName: 'Amiodarone Hydrochloride',
    brandNames: ['Cordarone IV', 'Nexterone'],
    category: 'Class III Antiarrhythmic Injection',
    diseaseGroup: 'Heart, Stroke & Clots',
    administrationRoute: 'IV (Intravenous)',
    description:
      'ACLS antiarrhythmic stabilizing refractory ventricular fibrillation (VF), pulseless ventricular tachycardia (VT), and rapid atrial fibrillation.',
    indications: ['Ventricular fibrillation (Cardiac arrest)', 'Ventricular tachycardia', 'Atrial fibrillation (acute)'],
    standardDosage: 'Cardiac arrest: 300mg IV push, repeat 150mg. Stable VT/AF: 150mg IV over 10 min then infusion.',
    contraindications: ['Cardiogenic shock (unless arrest)', 'Severe sinus node dysfunction / 2nd-3rd degree block'],
    sideEffects: ['Hypotension during infusion', 'Bradycardia', 'Phlebitis'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Amber vial / premixed bag',
    color: 'Clear pale yellow solution',
    imprint: 'AMIODARONE HCl 50 mg/mL',
    manufacturer: 'Pfizer / Baxter'
  }),
  makeInjection({
    id: 'inj-labetalol-iv',
    name: 'Labetalol 20mg IV (Hypertensive Crisis)',
    genericName: 'Labetalol Hydrochloride',
    brandNames: ['Trandate', 'Normodyne'],
    category: 'Combined Alpha/Beta-Blocker Injection',
    diseaseGroup: 'Heart, Stroke & Clots',
    administrationRoute: 'IV (Intravenous)',
    description:
      'Predictably lowers dangerously elevated blood pressure in hypertensive emergencies, aortic dissection, stroke, and severe pregnancy preeclampsia.',
    indications: ['Hypertensive emergency', 'Acute aortic dissection', 'Pre-eclampsia blood pressure crisis'],
    standardDosage: '10mg - 20mg IV push over 2 minutes; may double every 10 min up to 80mg per bolus.',
    contraindications: ['Asthma / severe bronchospasm', 'Severe bradycardia', 'Decompensated heart failure'],
    sideEffects: ['Postural hypotension', 'Scalp tingling', 'Bradycardia'],
    verifiedImageUrl: IMG_VIAL,
    shape: '20mL multi-dose glass vial',
    color: 'Clear colorless solution',
    imprint: 'LABETALOL 5 mg/mL IV',
    manufacturer: 'Hospira / Prometheus'
  }),

  // ==========================================
  // 5. PAIN, NAUSEA & SURGERY
  // ==========================================
  makeInjection({
    id: 'inj-ketorolac-30',
    name: 'Toradol 30mg/mL (Ketorolac)',
    genericName: 'Ketorolac Tromethamine',
    brandNames: ['Toradol'],
    category: 'Potent Parenteral NSAID Analgesic',
    diseaseGroup: 'Pain, Nausea & Surgery',
    administrationRoute: 'IM / IV',
    description:
      'Non-opioid injectable NSAID delivering opioid-level analgesia for acute kidney stone colic, post-operative pain, and severe orthopedic trauma.',
    indications: ['Kidney stone pain (Renal colic)', 'Post-operative pain', 'Acute severe musculoskeletal pain'],
    standardDosage: 'Adults < 65 yrs: 30mg IV or 60mg IM single dose (or 15-30mg q6h for max 5 days total).',
    contraindications: ['Active peptic ulcer / GI bleed', 'Renal impairment', 'Before major surgery (bleeding risk)'],
    sideEffects: ['Gastric irritation', 'Renal injury if dehydrated', 'Injection site discomfort'],
    verifiedImageUrl: IMG_AMP,
    shape: '1mL / 2mL sterile glass vial',
    color: 'Clear slightly yellow liquid',
    imprint: 'KETOROLAC 30 mg/mL',
    manufacturer: 'Roche / Hospira'
  }),
  makeInjection({
    id: 'inj-ondansetron-4mg',
    name: 'Zofran 4mg/2mL IV (Ondansetron)',
    genericName: 'Ondansetron Hydrochloride',
    brandNames: ['Zofran', 'Emeset'],
    category: '5-HT3 Antiemetic Injection',
    diseaseGroup: 'Pain, Nausea & Surgery',
    administrationRoute: 'IV / IM',
    description:
      'Fast-acting parenteral antinausea injection halting acute gastroenteritis vomiting, chemotherapy-induced nausea, and post-surgical emesis.',
    indications: ['Severe vomiting & gastroenteritis', 'Post-operative nausea', 'Chemotherapy nausea', 'Hyperemesis'],
    standardDosage: '4mg IV slowly over 2 minutes (or 4mg IM) every 8 hours as needed.',
    contraindications: ['Congenital Long QT syndrome', 'Apomorphine co-use'],
    sideEffects: ['Headache', 'Mild constipation', 'QT prolongation at high doses'],
    verifiedImageUrl: IMG_AMP,
    shape: '2mL clear glass vial',
    color: 'Clear colorless solution',
    imprint: 'ONDANSETRON 2 mg/mL',
    manufacturer: 'Novartis / Cipla'
  }),
  makeInjection({
    id: 'inj-sumatriptan-sc',
    name: 'Imitrex STATdose 6mg SC (Migraine)',
    genericName: 'Sumatriptan Succinate',
    brandNames: ['Imitrex', 'Zembrace'],
    category: 'Subcutaneous Antimigraine Injection',
    diseaseGroup: 'Pain, Nausea & Surgery',
    administrationRoute: 'SC (Subcutaneous Autoinjector)',
    description:
      'Fastest abortive treatment for debilitating migraine attacks with vomiting and acute cluster headaches, acting within 10 to 15 minutes.',
    indications: ['Severe acute migraine', 'Cluster headache', 'Migraine with severe vomiting'],
    standardDosage: '6mg subcutaneously at onset; may repeat once after 1 hour if needed (max 12mg/24h).',
    contraindications: ['Coronary artery disease', 'Uncontrolled hypertension', 'Prior stroke / TIA'],
    sideEffects: ['Transient flushing', 'Chest/neck pressure sensation', 'Site stinging'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Pre-filled STATdose autoinjector pen',
    color: 'Clear colorless solution',
    imprint: 'IMITREX 6mg SC',
    manufacturer: 'GlaxoSmithKline'
  }),
  makeInjection({
    id: 'inj-lidocaine-2',
    name: 'Lidocaine 1% / 2% Local Anesthetic',
    genericName: 'Lidocaine Hydrochloride',
    brandNames: ['Xylocaine'],
    category: 'Amide Local Anesthetic & Antiarrhythmic',
    diseaseGroup: 'Pain, Nausea & Surgery',
    administrationRoute: 'Local Infiltration / Nerve Block / IV',
    description:
      'Rapid-onset local anesthetic numbing tissues for wound suturing, dental procedures, minor surgery, and refractory ventricular arrhythmias.',
    indications: ['Wound suturing & minor surgery', 'Dental nerve block', 'Ventricular arrhythmias (IV preservative-free)'],
    standardDosage: 'Infiltration: up to 4.5 mg/kg without epinephrine (7 mg/kg with epinephrine).',
    contraindications: ['Severe amide anesthetic allergy', 'Stokes-Adams syndrome'],
    sideEffects: ['Metallic taste / tinnitus if systemic toxicity occurs'],
    verifiedImageUrl: IMG_VIAL,
    shape: '20mL / 50mL flip-top vial',
    color: 'Clear colorless solution',
    imprint: 'LIDOCAINE HCl 2%',
    manufacturer: 'Fresenius Kabi / Aspen'
  }),

  // ==========================================
  // 6. AUTOIMMUNE, ASTHMA & ONCOLOGY
  // ==========================================
  makeInjection({
    id: 'inj-dexamethasone-4mg',
    name: 'Dexamethasone 4mg/mL Injection',
    genericName: 'Dexamethasone Sodium Phosphate',
    brandNames: ['Decadron', 'Dexona'],
    category: 'Potent Corticosteroid Injection',
    diseaseGroup: 'Autoimmune & Oncology',
    administrationRoute: 'IV / IM',
    description:
      'Long-acting anti-inflammatory corticosteroid treating severe croup, cerebral edema, status asthmaticus, severe COVID-19 hypoxia, and allergic flares.',
    indications: [
      'Severe asthma / Croup airway edema',
      'Brain tumor / Cerebral edema',
      'Hypoxic COVID-19 pneumonia',
      'Severe autoimmune or allergic crisis'
    ],
    standardDosage: '4mg to 10mg IV or IM initially depending on indication (6mg daily x10d for hypoxic COVID-19).',
    contraindications: ['Systemic untreated fungal infection'],
    sideEffects: ['Hyperglycemia', 'Insomnia', 'Transient perineal tingling if pushed fast IV'],
    verifiedImageUrl: IMG_AMP,
    shape: '1mL / 5mL sterile glass vial',
    color: 'Clear colorless liquid',
    imprint: 'DEXAMETHASONE 4 mg/mL',
    manufacturer: 'Fresenius Kabi / Zydus'
  }),
  makeInjection({
    id: 'inj-adalimumab-40',
    name: 'Humira 40mg/0.4mL Pen (Adalimumab)',
    genericName: 'Adalimumab',
    brandNames: ['Humira', 'Amjevita', 'Hyrimoz'],
    category: 'Biologic TNF-Alpha Inhibitor',
    diseaseGroup: 'Autoimmune & Oncology',
    administrationRoute: 'SC (Subcutaneous Biweekly)',
    description:
      'Monoclonal antibody blocking TNF-alpha inflammation in rheumatoid arthritis, Crohn disease, ulcerative colitis, ankylosing spondylitis, and psoriasis.',
    indications: [
      'Rheumatoid arthritis',
      'Crohn disease & Ulcerative colitis',
      'Plaque psoriasis & Psoriatic arthritis',
      'Ankylosing spondylitis'
    ],
    standardDosage: 'Adults: 40mg subcutaneously every other week (higher loading regimen for IBD).',
    contraindications: ['Active tuberculosis or serious opportunistic infection', 'Severe heart failure'],
    sideEffects: ['Injection site reaction', 'Increased respiratory infection susceptibility'],
    verifiedImageUrl: IMG_PEN,
    shape: 'Single-dose pre-filled biologic pen',
    color: 'Clear colorless solution',
    imprint: 'HUMIRA 40mg AbbVie',
    manufacturer: 'AbbVie'
  }),
  makeInjection({
    id: 'inj-triamcinolone-40',
    name: 'Kenalog-40 (Triamcinolone Acetonide)',
    genericName: 'Triamcinolone Acetonide',
    brandNames: ['Kenalog-40', 'Tricort'],
    category: 'Depot Corticosteroid Injection',
    diseaseGroup: 'Autoimmune & Oncology',
    administrationRoute: 'Intra-articular (Joint) / Deep IM',
    description:
      'Extended-release corticosteroid suspension injected directly into inflamed joints (knee, shoulder) for osteoarthritis flares, bursitis, and keloid scars.',
    indications: ['Knee / Shoulder Osteoarthritis', 'Rheumatoid joint flare', 'Bursitis & Tendonitis', 'Keloid scars'],
    standardDosage: 'Intra-articular: 10mg to 40mg depending on joint size; strictly NOT for IV use.',
    contraindications: ['Septic / infected joint', 'Intravenous administration'],
    sideEffects: ['Temporary post-injection flare', 'Local skin atrophy / depigmentation'],
    verifiedImageUrl: IMG_VIAL,
    shape: 'Milky white suspension vial',
    color: 'White microcrystalline suspension',
    imprint: 'KENALOG-40 40 mg/mL (NOT FOR IV)',
    manufacturer: 'Bristol-Myers Squibb'
  }),
  makeInjection({
    id: 'inj-pembrolizumab-100',
    name: 'Keytruda 100mg/4mL IV (Pembrolizumab)',
    genericName: 'Pembrolizumab',
    brandNames: ['Keytruda'],
    category: 'Oncology PD-1 Checkpoint Immunotherapy',
    diseaseGroup: 'Autoimmune & Oncology',
    administrationRoute: 'IV (Intravenous Infusion)',
    description:
      'Humanized anti-PD-1 monoclonal antibody empowering T-cells to target melanoma, non-small cell lung cancer, head & neck, renal, and breast cancers.',
    indications: [
      'Melanoma',
      'Non-small cell lung cancer (NSCLC)',
      'Triple-negative breast cancer',
      'Renal cell & Urothelial carcinoma'
    ],
    standardDosage: '200mg IV infusion over 30 minutes every 3 weeks (or 400mg every 6 weeks).',
    contraindications: ['Severe life-threatening immune-mediated organ toxicity'],
    sideEffects: ['Fatigue', 'Immune-mediated thyroiditis/colitis/pneumonitis', 'Rash'],
    verifiedImageUrl: IMG_VIAL,
    shape: '4mL refrigerated single-dose oncology vial',
    color: 'Clear to slightly opalescent liquid',
    imprint: 'KEYTRUDA 100mg MERCK',
    manufacturer: 'Merck & Co. (MSD)'
  }),

  // ==========================================
  // 7. VACCINES, VITAMINS & HORMONES
  // ==========================================
  makeInjection({
    id: 'inj-cyanocobalamin-1000',
    name: 'Vitamin B12 1000mcg/mL (Cyanocobalamin)',
    genericName: 'Cyanocobalamin / Hydroxocobalamin',
    brandNames: ['Neurobion', 'Nascobal', 'Neo-Cytamen'],
    category: 'Hematologic & Neurologic Vitamin Injection',
    diseaseGroup: 'Vaccines, Vitamins & Hormones',
    administrationRoute: 'IM / Deep SC',
    description:
      'Parenteral Vitamin B12 bypassing GI malabsorption to cure pernicious anemia, megaloblastic anemia, and B12-deficiency peripheral neuropathy.',
    indications: ['Pernicious anemia', 'Vitamin B12 deficiency', 'Peripheral neuropathy', 'Post-bariatric malabsorption'],
    standardDosage: '1000mcg IM daily or 3x/week initially, then 1000mcg IM once monthly for maintenance.',
    contraindications: ['Cobalt hypersensitivity', 'Leber hereditary optic neuropathy'],
    sideEffects: ['Distinctive bright ruby-red solution color (normal)', 'Mild injection sting'],
    verifiedImageUrl: IMG_AMP,
    shape: '1mL amber ampoule or multi-dose vial',
    color: 'Clear dark red solution',
    imprint: 'CYANOCOBALAMIN 1000 mcg/mL',
    manufacturer: 'Merck / Pfizer'
  }),
  makeInjection({
    id: 'inj-iron-sucrose-100',
    name: 'Venofer 100mg/5mL IV (Iron Sucrose)',
    genericName: 'Iron Sucrose',
    brandNames: ['Venofer', 'Orofer-S'],
    category: 'Intravenous Hematopoietic Iron Complex',
    diseaseGroup: 'Vaccines, Vitamins & Hormones',
    administrationRoute: 'IV (Intravenous)',
    description:
      'Replenishes iron stores rapidly in severe iron-deficiency anemia, chronic kidney disease, and pregnancy when oral iron fails or is poorly tolerated.',
    indications: ['Severe iron-deficiency anemia', 'Chronic kidney disease anemia', 'Pregnancy anemia'],
    standardDosage: '100mg to 200mg IV slow push or diluted infusion per hematology protocol.',
    contraindications: ['Iron overload (Hemochromatosis)', 'Anemia not caused by iron deficiency'],
    sideEffects: ['Transient metallic taste', 'Mild hypotension', 'Venous warmth'],
    verifiedImageUrl: IMG_VIAL,
    shape: '5mL dark brown iron complex vial',
    color: 'Dark brown opaque solution',
    imprint: 'VENOFER 20 mg/mL IV',
    manufacturer: 'American Regent / Vifor'
  }),
  makeInjection({
    id: 'inj-tetanus-toxoid',
    name: 'Tdap / Tetanus Toxoid 0.5mL Vaccine',
    genericName: 'Tetanus, Diphtheria & Acellular Pertussis Vaccine',
    brandNames: ['Boostrix', 'Adacel', 'TT Vaccine'],
    category: 'Immunization / Prophylaxis Injection',
    diseaseGroup: 'Vaccines, Vitamins & Hormones',
    administrationRoute: 'IM (Deltoid Muscle)',
    description:
      'Essential immunization preventing fatal Clostridium tetani lockjaw after contaminated wounds and providing routine 10-year booster immunity.',
    indications: ['Contaminated wound tetanus prophylaxis', 'Routine 10-year booster', 'Pertussis protection in pregnancy'],
    standardDosage: '0.5mL intramuscularly into the deltoid muscle.',
    contraindications: ['Prior severe anaphylaxis or encephalopathy after pertussis vaccine'],
    sideEffects: ['Deltoid arm soreness', 'Mild low-grade fever'],
    verifiedImageUrl: IMG_PEN,
    shape: '0.5mL single-dose pre-filled syringe',
    color: 'Cloudy white homogeneous suspension',
    imprint: 'BOOSTRIX / ADACEL 0.5 mL',
    manufacturer: 'GSK / Sanofi Pasteur'
  }),
  makeInjection({
    id: 'inj-oxytocin-10',
    name: 'Pitocin 10 Units/mL (Oxytocin)',
    genericName: 'Oxytocin',
    brandNames: ['Pitocin', 'Syntocinon'],
    category: 'Obstetric Uterotonic Hormone Injection',
    diseaseGroup: 'Vaccines, Vitamins & Hormones',
    administrationRoute: 'IV Infusion / IM (Postpartum)',
    description:
      'Standard obstetric injection stimulating rhythmic uterine contractions to prevent or treat postpartum hemorrhage and induce medically indicated labor.',
    indications: ['Postpartum hemorrhage prevention', 'Medically indicated labor induction', 'Uterine atony'],
    standardDosage: 'Postpartum prophylaxis: 10 units IM after delivery of placenta (or controlled dilute IV infusion).',
    contraindications: ['Fetal distress without imminent delivery', 'Cephalopelvic disproportion', 'Placenta previa'],
    sideEffects: ['Uterine hyperstimulation if IV rate excessive', 'Transient hypotension'],
    verifiedImageUrl: IMG_AMP,
    shape: '1mL sterile ampoule or vial',
    color: 'Clear colorless solution',
    imprint: 'PITOCIN 10 USP Units/mL',
    manufacturer: 'Par Pharmaceutical / Novartis'
  })
];
