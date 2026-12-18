import { Medicine } from '../types';

export const VETERINARY_SPECIES = [
  'All Species',
  'Dogs',
  'Cats',
  'Cattle & Livestock',
  'Horses',
  'Poultry & Birds'
] as const;

export const VETERINARY_MEDICINES: Medicine[] = [
  {
    id: 'vet-apoquel-16',
    name: 'Apoquel 16mg (Veterinary)',
    genericName: 'Oclacitinib Maleate',
    brandNames: ['Apoquel', 'Apoquel Chewable'],
    category: 'Veterinary JAK Inhibitor (Antipruritic)',
    description: 'Targeted Janus kinase (JAK) inhibitor for rapid control of pruritus associated with allergic dermatitis and atopic dermatitis in dogs.',
    indications: ['Allergic dermatitis', 'Itching & scratching', 'Atopic dermatitis', 'Flea allergy skin flare', 'Skin redness (Canine)'],
    standardDosage: 'Dogs (>= 12 months): 0.4 - 0.6 mg/kg orally twice daily for up to 14 days, then once daily for maintenance.',
    contraindications: ['Dogs under 12 months of age', 'Serious bacterial/fungal infections or demodicosis', 'Breeding, pregnant, or lactating dogs'],
    sideEffects: ['Mild vomiting', 'Diarrhea', 'Lethargy', 'Transient decrease in white blood cell count'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    shape: 'Oval film-coated scored tablet',
    color: 'White to off-white',
    imprint: 'AQ / L (16mg) debossed on both sides',
    manufacturer: 'Zoetis Inc.',
    packagingDetails: {
      blisterType: 'High-barrier foil blister card or HDPE veterinary clinic bottle',
      securitySealDescription: 'Zoetis holographic authenticity seal with verifiable 2D Datamatrix serial',
      batchNumberFormat: 'LOT: [0-9]{6}[A-Z]{2}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Sharp "AQ" and strength code ("S", "M", or "L") embossed clearly on both sides',
      'Clean break-line allowing accurate weight-based half-tablet dosing',
      'Intact Zoetis tamper-evident induction seal and verifiable QR/Datamatrix'
    ],
    counterfeitWarnings: [
      'Blurred or missing "AQ L" lettering on the scored tablet face',
      'Soft chalky tablet crumbling when split along the score line',
      'Unsealed loose bottle without Zoetis batch registry code'
    ],
    quantumAffinityIndex: 95.4,
    isVeterinary: true,
    targetSpecies: ['Dogs'],
    speciesSafetyNotes: [
      'Approved strictly for dogs 12 months and older; not evaluated for cats or humans.',
      'Monitor for secondary skin infections or ear infections during long-term therapy.'
    ]
  },
  {
    id: 'vet-simparica-trio',
    name: 'Simparica Trio Chewables',
    genericName: 'Sarolaner / Moxidectin / Pyrantel',
    brandNames: ['Simparica Trio', 'Simparica'],
    category: 'Veterinary Antiparasitic (Triple Protection)',
    description: 'Monthly liver-flavored chewable tablet preventing heartworm disease, treating roundworms/hookworms, and killing fleas and 5 tick species in dogs.',
    indications: ['Fleas', 'Ticks', 'Heartworm prevention', 'Roundworms', 'Hookworms', 'Tick-borne disease prevention'],
    standardDosage: 'One weight-calibrated chewable tablet orally once a month (Dogs >= 8 weeks and >= 1.3 kg / 2.8 lbs).',
    contraindications: ['Puppies under 8 weeks of age', 'Dogs with history of uncontrolled seizures (use caution with isoxazolines)'],
    sideEffects: ['Mild vomiting', 'Diarrhea', 'Transient lethargy', 'Decreased appetite'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80',
    shape: 'Pentagon / shield-shaped chewable tablet',
    color: 'Mottled reddish-brown',
    imprint: 'Weight-band code embossed on tablet face',
    manufacturer: 'Zoetis Animal Health',
    packagingDetails: {
      blisterType: 'Color-coded moisture-sealed monthly blister pack by dog weight range',
      securitySealDescription: 'Zoetis micro-printed foil backing with color-matched weight band box',
      batchNumberFormat: 'LOT: [0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Distinct mottled reddish-brown liver-scented chewable texture',
      'Foil backing displays exact weight range matching exterior carton',
      'Crisp batch code and expiry date laser-printed on foil edge'
    ],
    counterfeitWarnings: [
      'Unlabeled foil blister or mismatched weight-band color coding',
      'Strong chemical odor instead of savory liver aroma',
      'Spelling errors on English/Spanish dosage panel'
    ],
    quantumAffinityIndex: 96.2,
    isVeterinary: true,
    targetSpecies: ['Dogs'],
    speciesSafetyNotes: [
      'Canine formulation only—do NOT administer to cats.',
      'Isoxazoline class: consult veterinarian before use in dogs with epilepsy or seizure history.'
    ]
  },
  {
    id: 'vet-nexgard-chew',
    name: 'NexGard Chewables (Afoxolaner)',
    genericName: 'Afoxolaner',
    brandNames: ['NexGard', 'NexGard Spectra'],
    category: 'Veterinary Ectoparasiticide (Isoxazoline)',
    description: 'Beef-flavored monthly soft chew killing adult fleas and black-legged, American dog, lone star, and brown dog ticks.',
    indications: ['Flea infestation', 'Tick infestation', 'Lyme disease vector prevention', 'Demodex & Sarcoptes mites (veterinary off-label)'],
    standardDosage: '2.5 mg/kg orally once every 30 days according to dog weight band.',
    contraindications: ['Dogs under 8 weeks or under 2 kg (4 lbs)', 'History of neurological tremors/seizures'],
    sideEffects: ['Vomiting', 'Dry/flaky skin', 'Diarrhea', 'Lethargy'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1550572017-ed200f5e6343?auto=format&fit=crop&w=800&q=80',
    shape: 'Soft square/rectangular beef chew',
    color: 'Dark reddish-brown',
    imprint: 'Merial / Boehringer Ingelheim molded square',
    manufacturer: 'Boehringer Ingelheim Animal Health',
    packagingDetails: {
      blisterType: 'Peel-back child-resistant blister card',
      securitySealDescription: 'Boehringer Ingelheim tamper-evident carton seal with serial barcode',
      batchNumberFormat: 'BN: [A-Z0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Soft pliable beef-scented square chewable (not hard chalky pill)',
      'Each blister pocket is individually labeled with active strength in mg',
      'Clean peel-back foil with zero adhesive smudge'
    ],
    counterfeitWarnings: [
      'Hard brittle tablet instead of pliable soft chew',
      'Missing individual pocket labeling on foil backing',
      'Suspiciously loose outer carton without tamper stickers'
    ],
    quantumAffinityIndex: 94.7,
    isVeterinary: true,
    targetSpecies: ['Dogs'],
    speciesSafetyNotes: [
      'Formulated strictly for dogs; use NexGard Combo (esafoxolaner) for cats.',
      'Seek veterinary guidance if dog has prior seizure disorders.'
    ]
  },
  {
    id: 'vet-rimadyl-75',
    name: 'Rimadyl 75mg Chewables',
    genericName: 'Carprofen (Veterinary)',
    brandNames: ['Rimadyl', 'Novox', 'Vetprofen'],
    category: 'Veterinary NSAID (Pain & Osteoarthritis)',
    description: 'Non-steroidal anti-inflammatory drug formulated specifically for relief of pain and inflammation associated with canine osteoarthritis and orthopedic surgery.',
    indications: ['Osteoarthritis', 'Joint pain & limping', 'Post-operative pain', 'Hip dysplasia discomfort', 'Soft tissue inflammation'],
    standardDosage: 'Dogs: 4.4 mg/kg per day as a single daily dose or divided into 2.2 mg/kg twice daily.',
    contraindications: ['Cats (strictly contraindicated for chronic use)', 'Dehydrated, hypovolemic, or hypotensive dogs', 'Active GI ulceration or renal/hepatic disease'],
    sideEffects: ['Decreased appetite', 'Vomiting', 'Dark/tarry stools', 'Increased thirst/urination'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    shape: 'Scored bone-shaped or round brown chewable tablet',
    color: 'Light brown speckled',
    imprint: 'R / 75 or Pfizer R75 debossed',
    manufacturer: 'Zoetis Inc.',
    packagingDetails: {
      blisterType: 'Amber light-resistant pharmacy bottle with child-resistant cap',
      securitySealDescription: 'Foil inner induction seal with Zoetis veterinary warning label',
      batchNumberFormat: 'LOT: [0-9]{6}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Clear "R" and strength stamp on smooth speckled liver-flavored chewable',
      'Child-resistant closure with intact foil seal under cap',
      'Exact mg strength printed prominently on front veterinary panel'
    ],
    counterfeitWarnings: [
      'Unscored plain white tablet substituted inside bottle',
      'Missing or broken inner foil induction seal',
      'Smudged lot numbers or photocopied label texture'
    ],
    quantumAffinityIndex: 93.1,
    isVeterinary: true,
    targetSpecies: ['Dogs'],
    speciesSafetyNotes: [
      'Do NOT give Rimadyl to cats or combine with corticosteroids or other NSAIDs.',
      'Give with food and ensure continuous access to fresh drinking water.'
    ]
  },
  {
    id: 'vet-metacam-oral',
    name: 'Metacam Oral Suspension (1.5 mg/mL)',
    genericName: 'Meloxicam (Veterinary)',
    brandNames: ['Metacam', 'Meloxidyl', 'Loxicom'],
    category: 'Veterinary NSAID (Cox-2 Preferential)',
    description: 'Honey-flavored oral meloxicam suspension for acute and chronic musculoskeletal pain in dogs, and injectable/oral formulations for cats and cattle.',
    indications: ['Arthritis', 'Musculoskeletal pain', 'Post-surgical analgesia', 'Mastitis inflammation (Cattle)', 'Fever & lameness'],
    standardDosage: 'Dogs: 0.2 mg/kg loading day 1, then 0.1 mg/kg once daily mixed with food. Cats: single or ultra-low veterinary dose only.',
    contraindications: ['Pregnant or lactating animals', 'GI bleeding, renal impairment, or hepatic dysfunction', 'Repeated high-dose oral use in cats'],
    sideEffects: ['Loss of appetite', 'Vomiting', 'Diarrhea', 'Renal stress if dehydrated'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80',
    shape: 'Opaque white plastic dropper bottle with calibrated weight syringe',
    color: 'Yellowish-white viscous oral suspension',
    imprint: 'Calibrated kg dosing syringe (Dogs 1.5 mg/mL vs Cats 0.5 mg/mL)',
    manufacturer: 'Boehringer Ingelheim Vetmedica',
    packagingDetails: {
      blisterType: 'Cartoned HDPE dropper bottle with species-specific measuring syringe',
      securitySealDescription: 'Tamper-evident breakable plastic cap ring',
      batchNumberFormat: 'LOT: [A-Z0-9]{6}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Includes species-calibrated dosing syringe matching bottle concentration (1.5 mg/mL vs 0.5 mg/mL)',
      'Intact tamper-evident cap ring prior to first twist',
      'Smooth homogeneous suspension after gentle shaking'
    ],
    counterfeitWarnings: [
      'Missing calibrated dosing syringe (high overdose risk for cats/small dogs)',
      'Separated watery layer that does not re-suspend',
      'Unclear concentration label (1.5 mg/mL dog bottle vs 0.5 mg/mL cat bottle)'
    ],
    quantumAffinityIndex: 92.6,
    isVeterinary: true,
    targetSpecies: ['Dogs', 'Cats', 'Cattle & Livestock'],
    withdrawalPeriod: 'Cattle (Injectable 20 mg/mL): Milk 5 days, Meat 15 days (verify regional label).',
    speciesSafetyNotes: [
      'CRITICAL: Never use the 1.5 mg/mL Dog concentration syringe for Cats—feline renal toxicity risk if overdosed.',
      'Always shake well and dose strictly by exact body weight.'
    ]
  },
  {
    id: 'vet-clavamox-250',
    name: 'Clavamox 250mg Veterinary Tablets',
    genericName: 'Amoxicillin / Clavulanate Potassium',
    brandNames: ['Clavamox', 'Synulox'],
    category: 'Veterinary Broad-Spectrum Antibiotic',
    description: 'Potentiated penicillin antibiotic effective against beta-lactamase-producing bacteria causing skin pyoderma, periodontal disease, and urinary tract infections in dogs and cats.',
    indications: ['Skin infection (Pyoderma)', 'Urinary tract infection (UTI)', 'Dental / Periodontal abscess', 'Bite wounds', 'Respiratory bacterial infection'],
    standardDosage: 'Dogs & Cats: 13.75 mg/kg orally every 12 hours for 5 to 14 days (complete full course).',
    contraindications: ['Penicillin or cephalosporin hypersensitivity', 'Small herbivores (rabbits, guinea pigs, hamsters — fatal gut dysbiosis)'],
    sideEffects: ['Nausea', 'Vomiting', 'Soft stools/diarrhea', 'Decreased appetite'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80',
    shape: 'Oval film-coated veterinary tablet',
    color: 'Pinkish-tan or Off-white',
    imprint: 'CLAVAMOX 250 debossed',
    manufacturer: 'Zoetis Inc.',
    packagingDetails: {
      blisterType: 'Moisture-impervious aluminum-aluminum foil strip (clavulanate is humidity-sensitive)',
      securitySealDescription: 'Hermetic Alu-Alu foil strip protecting tablet from atmospheric moisture',
      batchNumberFormat: 'LOT: [0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Packaged strictly in sealed Alu-Alu foil strips (never loose unsealed jars)',
      'Firm dry tablet with zero brown moisture spots',
      'Sharp imprinted strength markings'
    ],
    counterfeitWarnings: [
      'Sold loose in non-airtight bags (clavulanate rapidly degrades in humidity)',
      'Tablets appear swollen, darkened, or sticky',
      'Missing batch number on foil strip'
    ],
    quantumAffinityIndex: 94.0,
    isVeterinary: true,
    targetSpecies: ['Dogs', 'Cats'],
    speciesSafetyNotes: [
      'NEVER administer to rabbits, guinea pigs, chinchillas, or hamsters—causes fatal enterotoxemia.',
      'Give with a small meal if stomach upset occurs.'
    ]
  },
  {
    id: 'vet-baytril-136',
    name: 'Baytril 136mg Taste Tabs',
    genericName: 'Enrofloxacin (Veterinary)',
    brandNames: ['Baytril', 'Enroflox'],
    category: 'Veterinary Fluoroquinolone Antibiotic',
    description: 'Broad-spectrum fluoroquinolone bactericidal antibiotic reserved for complicated respiratory, dermal, prostatic, and urinary infections in animals.',
    indications: ['Deep pyoderma', 'Complicated UTI / Prostatitis', 'Bacterial pneumonia', 'Tick-borne secondary infection', 'Livestock respiratory disease'],
    standardDosage: 'Dogs: 5 - 20 mg/kg orally once daily. Cats: strictly <= 5 mg/kg/day max.',
    contraindications: ['Growing puppies (cartilage damage risk)', 'High doses in cats (retinal degeneration/blindness)', 'Pregnant animals'],
    sideEffects: ['GI upset', 'Cartilage erosion in young growing dogs', 'Retinal toxicity in cats if >5 mg/kg/day'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=800&q=80',
    shape: 'Round biconvex flavored tablet',
    color: 'Beige / Light tan',
    imprint: 'BAYTRIL 136 or Bayer cross',
    manufacturer: 'Elanco Animal Health',
    packagingDetails: {
      blisterType: 'Clinic HDPE bottle or blister strip with veterinary prescription Rx label',
      securitySealDescription: 'Elanco security hologram with GS1 batch barcode',
      batchNumberFormat: 'LOT: [A-Z0-9]{8}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Distinct Elanco / Bayer embossed imprint on tablet',
      'Intact factory tamper seal and clear Rx veterinary caution',
      'Uniform tan coloration without mottling'
    ],
    counterfeitWarnings: [
      'Missing strength stamp (22.7mg, 68mg, or 136mg)',
      'No veterinary prescription caution or missing manufacturer lot',
      'Chalky crumbling edge'
    ],
    quantumAffinityIndex: 93.5,
    isVeterinary: true,
    targetSpecies: ['Dogs', 'Cats', 'Cattle & Livestock', 'Poultry & Birds'],
    withdrawalPeriod: 'Cattle: Do NOT use in dairy cattle producing milk for human consumption; 28-day meat withdrawal (country-dependent).',
    speciesSafetyNotes: [
      'FELINE BLINDNESS WARNING: Never exceed 5 mg/kg/day in cats—higher doses cause irreversible retinal degeneration.',
      'Avoid in rapid-growth phase puppies (small breeds <8 mo, giant breeds <18 mo).'
    ]
  },
  {
    id: 'vet-ivomec-1',
    name: 'Ivomec 1% Injection / Oral',
    genericName: 'Ivermectin (Veterinary)',
    brandNames: ['Ivomec', 'Heartgard', 'Noromectin', 'Eqvalan'],
    category: 'Veterinary Macrocyclic Lactone Antiparasitic',
    description: 'Broad-spectrum endectocide controlling gastrointestinal roundworms, lungworms, grubs, sucking lice, and mange mites in cattle, swine, horses, and heartworm prophylaxis in pets.',
    indications: ['Internal roundworms', 'Mange mites', 'Cattle grubs & lice', 'Lungworms', 'Heartworm prevention (micro-dose)', 'Equine strongyles'],
    standardDosage: 'Cattle/Swine: 0.2 - 0.3 mg/kg (1 mL per 50 kg SC). Dogs heartworm: 6 mcg/kg monthly.',
    contraindications: ['Herding breeds with MDR1 gene mutation at high doses (Collies, Aussies, Shelties)', 'Turtles/chelonians (fatal)'],
    sideEffects: ['Neurotoxicity (ataxia, dilated pupils, coma) if overdosed or in MDR1-mutant dogs'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80',
    shape: 'Sterile multi-dose rubber-stoppered vial (1% injectable) or equine paste syringe',
    color: 'Clear colorless sterile solution',
    imprint: '1% w/v (10 mg/mL) Sterile Solution',
    manufacturer: 'Boehringer Ingelheim Animal Health',
    packagingDetails: {
      blisterType: 'Cartoned amber/clear glass multi-dose bottle with flip-off aluminum crimp seal',
      securitySealDescription: 'Boehringer holographic vial neck seal & batch verification',
      batchNumberFormat: 'LOT: [A-Z0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Crystal-clear particle-free solution with intact factory aluminum flip-top cap',
      'Clear 1% (10 mg/mL) livestock concentration printed with withdrawal notice',
      'Batch number on carton matches vial label identically'
    ],
    counterfeitWarnings: [
      'Cloudy solution or floating particulates in vial',
      'Loose crimp cap or missing rubber stopper seal',
      'Missing livestock meat/milk withdrawal period warnings'
    ],
    quantumAffinityIndex: 95.8,
    isVeterinary: true,
    targetSpecies: ['Cattle & Livestock', 'Horses', 'Dogs'],
    withdrawalPeriod: 'Cattle: 35 days meat withdrawal; do NOT use in lactating dairy cows.',
    speciesSafetyNotes: [
      'MDR1 BREED ALERT: Cattle 1% formulation is 1000x stronger than Heartgard—never guess doses for Collies, Australian Shepherds, or Shetland Sheepdogs.',
      'Not for human use.'
    ]
  },
  {
    id: 'vet-panacur-dewormer',
    name: 'Panacur C / Safe-Guard (Fenbendazole)',
    genericName: 'Fenbendazole',
    brandNames: ['Panacur', 'Safe-Guard', 'Panacur Equine'],
    category: 'Veterinary Benzimidazole Anthelmintic (Dewormer)',
    description: 'Safe, broad-spectrum dewormer eliminating roundworms, hookworms, whipworms, Taenia tapeworms, and Giardia across dogs, cats, horses, cattle, goats, and birds.',
    indications: ['Roundworms', 'Hookworms', 'Whipworms', 'Giardia diarrhea', 'Strongyles (Horses)', 'Lungworms (Cattle/Goats)'],
    standardDosage: 'Dogs/Cats: 50 mg/kg orally once daily for 3 consecutive days mixed with food. Horses: 5 - 10 mg/kg.',
    contraindications: ['Known hypersensitivity to benzimidazoles', 'Concurrent use with bromsalan flukicides in cattle'],
    sideEffects: ['Rare mild vomiting or loose stool as parasites clear'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    shape: 'Granule packet (22.2%), 10% oral suspension, or calibrated equine paste',
    color: 'White to off-white odorless granules or suspension',
    imprint: '22.2% (222 mg/g) or 100 mg/mL',
    manufacturer: 'Merck Animal Health (MSD)',
    packagingDetails: {
      blisterType: 'Sealed laminated foil sachets (1g, 2g, 4g) or HDPE drench bottle',
      securitySealDescription: 'Merck Animal Health batch foil stamp and tamper ring',
      batchNumberFormat: 'LOT: [0-9]{6}[A-Z]',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Airtight laminated foil pouches with crisp weight-band dosing chart',
      'Fine free-flowing white granules without clumping',
      'Synchronized lot and expiry stamp on outer box and inner pouches'
    ],
    counterfeitWarnings: [
      'Clumped wet powder inside packet',
      'Generic unbranded white pouches without Merck dosage table',
      'Blurred print or missing expiration date'
    ],
    quantumAffinityIndex: 91.9,
    isVeterinary: true,
    targetSpecies: ['Dogs', 'Cats', 'Horses', 'Cattle & Livestock', 'Poultry & Birds'],
    withdrawalPeriod: 'Cattle: Meat 8 days, Milk 0 hours (paste/drench per label; verify regional standards).',
    speciesSafetyNotes: [
      'Must be given for 3 consecutive days in dogs/cats for full parasite eradication.',
      'Safe during pregnancy in dogs when dosed per veterinarian instruction.'
    ]
  },
  {
    id: 'vet-cerenia-24',
    name: 'Cerenia 24mg Tablets',
    genericName: 'Maropitant Citrate',
    brandNames: ['Cerenia'],
    category: 'Veterinary NK1 Receptor Antagonist (Antiemetic)',
    description: 'Central and peripheral antiemetic preventing acute vomiting and motion sickness in dogs and cats by blocking Substance P at NK1 receptors.',
    indications: ['Acute vomiting', 'Motion sickness / car travel nausea', 'Gastritis nausea', 'Chemotherapy-induced emesis'],
    standardDosage: 'Acute vomiting: 2 mg/kg orally once daily (up to 5 days). Motion sickness (Dogs): 8 mg/kg 2 hours prior to travel.',
    contraindications: ['Puppies under 8 weeks (acute) or 16 weeks (motion sickness)', 'Suspected gastrointestinal foreign body obstruction (must rule out first)'],
    sideEffects: ['Excessive salivation', 'Lethargy', 'Mild diarrhea'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80',
    shape: 'Oval scored tablet',
    color: 'Pale peach / apricot',
    imprint: 'MPT / 24 debossed',
    manufacturer: 'Zoetis Inc.',
    packagingDetails: {
      blisterType: '4-tablet foil blister card inside color-coded carton',
      securitySealDescription: 'Zoetis blister foil verification with lot debossing',
      batchNumberFormat: 'LOT: [0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Pale peach tablet clearly stamped "MPT 24" (or 16, 60, 160)',
      '4-count perforated aluminum blister pack',
      'Clean break-line without powder flaking'
    ],
    counterfeitWarnings: [
      'White tablet instead of authentic pale peach hue',
      'Missing "MPT" imprint',
      'Cut or resealed blister pockets'
    ],
    quantumAffinityIndex: 94.3,
    isVeterinary: true,
    targetSpecies: ['Dogs', 'Cats'],
    speciesSafetyNotes: [
      'Rule out intestinal blockage or toxin ingestion before suppressing vomiting.',
      'Do not wrap tablets tightly in fatty cheese for motion sickness dosing (can delay absorption).'
    ]
  },
  {
    id: 'vet-vetmedin-5',
    name: 'Vetmedin 5mg Chewables',
    genericName: 'Pimobendan',
    brandNames: ['Vetmedin'],
    category: 'Veterinary Inodilator (Cardiac)',
    description: 'First-line cardiac medication managing mild, moderate, or severe congestive heart failure (CHF) due to myxomatous mitral valve disease or dilated cardiomyopathy in dogs.',
    indications: ['Congestive heart failure (CHF)', 'Mitral valve disease', 'Dilated cardiomyopathy (DCM)', 'Cardiac cough & exercise intolerance'],
    standardDosage: 'Dogs: 0.5 mg/kg total daily dose divided into two doses ~12 hours apart, given 1 hour BEFORE food.',
    contraindications: ['Hypertrophic cardiomyopathy (HCM)', 'Aortic stenosis or conditions where cardiac output increase is inappropriate'],
    sideEffects: ['Mild anorexia', 'Lethargy', 'Diarrhea', 'Transient tachycardia'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1550572017-ed200f5e6343?auto=format&fit=crop&w=800&q=80',
    shape: 'Oblong scored chewable tablet',
    color: 'Brownish-tan speckled',
    imprint: 'P 05 / BI logo',
    manufacturer: 'Boehringer Ingelheim Animal Health',
    packagingDetails: {
      blisterType: '50-count clinic bottle or foil blister strips',
      securitySealDescription: 'Boehringer Ingelheim tamper-evident bottle seal',
      batchNumberFormat: 'LOT: [0-9]{6}[A-Z]',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Embossed Boehringer logo and dosage code (P01, P02, P05, P10)',
      'Intact factory tamper seal',
      'Consistent speckled meat-flavored chewable finish'
    ],
    counterfeitWarnings: [
      'Unstamped generic tablet',
      'Broken cap seal or missing desiccant packet in bottle',
      'Discolored or crumbling tablets'
    ],
    quantumAffinityIndex: 96.9,
    isVeterinary: true,
    targetSpecies: ['Dogs'],
    speciesSafetyNotes: [
      'Administer approximately 1 hour BEFORE feeding for optimal cardiac absorption.',
      'Requires veterinary echocardiogram and regular cardiac monitoring.'
    ]
  },
  {
    id: 'vet-banamine-equine',
    name: 'Banamine (Flunixin Meglumine)',
    genericName: 'Flunixin Meglumine',
    brandNames: ['Banamine', 'Banamine Transdermal', 'Prevail'],
    category: 'Veterinary Equine & Bovine NSAID',
    description: 'Potent non-narcotic, non-steroidal analgesic, anti-inflammatory, and antipyretic for equine colic/musculoskeletal pain and bovine respiratory fever/endotoxemia.',
    indications: ['Equine colic visceral pain', 'Horse musculoskeletal inflammation', 'Bovine respiratory disease fever', 'Acute mastitis / Endotoxemia (Cattle)'],
    standardDosage: 'Horses: 1.1 mg/kg IV or oral paste once daily (max 5 days). Cattle: 1.1 - 2.2 mg/kg IV or pour-on transdermal.',
    contraindications: ['Cats & Dogs (high GI ulceration risk)', 'Intramuscular injection in horses (risk of fatal clostridial myonecrosis)', 'Dehydrated animals'],
    sideEffects: ['Gastric/right dorsal colonic ulcers', 'Renal papillary necrosis if dehydrated'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    shape: 'Sterile 50 mg/mL injectable vial, oral paste syringe, or pour-on bottle',
    color: 'Clear colorless solution or white oral paste',
    imprint: '50 mg/mL Veterinary Injectable / Oral Paste',
    manufacturer: 'Merck Animal Health',
    packagingDetails: {
      blisterType: 'Cartoned glass multi-dose vial or calibrated dial-a-dose paste syringe',
      securitySealDescription: 'Merck tamper-evident aluminum crimp seal and lot hologram',
      batchNumberFormat: 'LOT: [0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Clear sterile solution with Merck Animal Health holographic label',
      'Dial-a-dose syringe ring locks cleanly at weight notches',
      'Visible IV-only warning printed prominently on equine vial'
    ],
    counterfeitWarnings: [
      'Yellowish discoloration or sediment inside injectable bottle',
      'Missing IV administration warning',
      'Broken vial crimp cap'
    ],
    quantumAffinityIndex: 93.8,
    isVeterinary: true,
    targetSpecies: ['Horses', 'Cattle & Livestock'],
    withdrawalPeriod: 'Cattle: Meat 4 days (IV) / 8 days (Transdermal); Milk 36 hours (verify exact product label).',
    speciesSafetyNotes: [
      'EQUINE WARNING: Administer injectable Banamine strictly IV (never IM) due to risk of severe clostridial muscle infection.',
      'Never use in dogs or cats.'
    ]
  },
  {
    id: 'vet-revolution-cat',
    name: 'Revolution Plus / Selamectin Spot-On',
    genericName: 'Selamectin / Sarolaner (Topical)',
    brandNames: ['Revolution', 'Revolution Plus', 'Stronghold'],
    category: 'Veterinary Topical Endectocide',
    description: 'Single-dose monthly topical spot-on solution protecting cats and dogs against fleas, ear mites, ticks, heartworms, roundworms, and hookworms.',
    indications: ['Ear mites (Otodectes)', 'Flea infestation', 'Tick control', 'Heartworm prevention', 'Feline roundworms & hookworms'],
    standardDosage: 'Apply 1 weight-matched single-dose pipette directly to skin at base of neck once monthly.',
    contraindications: ['Kittens/puppies under 8 weeks of age', 'Oral ingestion (strictly topical)'],
    sideEffects: ['Temporary mild hair stiffening at application site', 'Transient lethargy or drooling if licked'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80',
    shape: 'Color-coded single-dose topical applicator tube',
    color: 'Clear to pale yellow liquid inside translucent pipette',
    imprint: 'Weight band printed directly on pipette collar',
    manufacturer: 'Zoetis Inc.',
    packagingDetails: {
      blisterType: 'Sealed blister tray containing 3 or 6 single-use pipettes',
      securitySealDescription: 'Zoetis holographic box seal and color-coded species silhouette',
      batchNumberFormat: 'LOT: [0-9]{6}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Clear feline/canine species icon and exact kg/lb range on every pipette',
      'Intact heat-sealed blister tray with crisp Zoetis batch code',
      'Liquid is clear and alcohol-scented, never cloudy'
    ],
    counterfeitWarnings: [
      'Pipettes missing printed weight band or species label',
      'Leaking plastic tube seals or evaporated half-empty pipettes',
      'Confusing Dog vs Cat packaging colors'
    ],
    quantumAffinityIndex: 95.1,
    isVeterinary: true,
    targetSpecies: ['Cats', 'Dogs'],
    speciesSafetyNotes: [
      'Apply high on the back of the neck where the cat/dog cannot lick it off.',
      'Safe and widely preferred first-line parasite protection for indoor & outdoor cats.'
    ]
  },
  {
    id: 'vet-oxytetracycline-la200',
    name: 'Liquamycin LA-200 (Oxytetracycline)',
    genericName: 'Oxytetracycline 200 mg/mL (Long-Acting)',
    brandNames: ['LA-200', 'Terramycin', 'Oxyvet', 'Biomycin'],
    category: 'Veterinary Tetracycline Antibiotic (Livestock & Poultry)',
    description: 'Long-acting broad-spectrum antibiotic treating bovine shipping fever (pneumonia), pinkeye (infectious keratoconjunctivitis), foot rot, swine pneumonia, and avian mycoplasmosis.',
    indications: ['Bovine shipping fever / pneumonia', 'Pinkeye (Cattle)', 'Foot rot', 'Anaplasmosis', 'Poultry respiratory CRD'],
    standardDosage: 'Cattle/Swine: 20 mg/kg (9 mg/lb = 4.5 mL per 100 lb) as a single deep IM or SC injection.',
    contraindications: ['Horses (high risk of fatal colitis)', 'Young animals during tooth enamel formation', 'Dairy cows if milk withdrawal not followed'],
    sideEffects: ['Injection site swelling', 'Transient discomfort', 'Tooth discoloration in neonates'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80',
    shape: 'Amber glass multi-dose bottle (200 mg/mL) or water-soluble poultry powder',
    color: 'Clear amber to dark brown sterile solution',
    imprint: '200 mg/mL Oxytetracycline Sterile',
    manufacturer: 'Zoetis Inc.',
    packagingDetails: {
      blisterType: 'Amber multi-dose injection bottle with tamper crimp',
      securitySealDescription: 'Zoetis embossed metallic cap seal and clear withdrawal chart',
      batchNumberFormat: 'LOT: [0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Clear amber liquid free of sediment or crystal precipitate',
      'Maximum 10 mL per injection site instruction clearly printed',
      'Factory-sealed aluminum cap with matching carton batch number'
    ],
    counterfeitWarnings: [
      'Murky black/tarry precipitate at bottom of bottle',
      'Missing meat/milk withdrawal schedule on label',
      'Loose metal cap or torn label adhesive'
    ],
    quantumAffinityIndex: 92.0,
    isVeterinary: true,
    targetSpecies: ['Cattle & Livestock', 'Poultry & Birds'],
    withdrawalPeriod: 'Cattle: 28 days pre-slaughter meat withdrawal; Milk 96 hours (verify exact formulation label).',
    speciesSafetyNotes: [
      'NEVER inject LA-200 into horses—causes severe, potentially fatal antibiotic-associated colitis.',
      'Limit single cattle injection site volume to 10 mL maximum to avoid tissue necrosis.'
    ]
  },
  {
    id: 'vet-doxycycline-100',
    name: 'Vibravet / Doxycycline 100mg Vet',
    genericName: 'Doxycycline Hyclate (Veterinary)',
    brandNames: ['Vibravet', 'Doxyvet', 'Ronaxan'],
    category: 'Veterinary Tetracycline Antibiotic',
    description: 'Lipophilic tetracycline antibiotic treating vector-borne tick diseases (Ehrlichiosis, Anaplasmosis, Lyme), Kennel Cough (Bordetella), leptospirosis, and feline Mycoplasma.',
    indications: ['Tick fever (Ehrlichiosis)', 'Lyme disease', 'Anaplasmosis', 'Kennel cough', 'Feline chlamydiosis / Mycoplasma', 'Psittacosis (Birds)'],
    standardDosage: 'Dogs & Cats: 5 mg/kg every 12 hours or 10 mg/kg once daily for 14 - 28 days.',
    contraindications: ['Pregnant/lactating animals', 'Very young puppies/kittens (enamel staining)'],
    sideEffects: ['Esophageal stricture in cats if given dry without water', 'Vomiting', 'Photosensitivity'],
    verifiedImageUrl: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=800&q=80',
    shape: 'Round yellow or light green film-coated tablet / paste',
    color: 'Light yellow or pale green',
    imprint: 'DOXY 100 or V100',
    manufacturer: 'Zoetis / Boehringer Ingelheim',
    packagingDetails: {
      blisterType: 'Opaque blister strip protecting light-sensitive doxycycline',
      securitySealDescription: 'Light-shielded aluminum blister strip with stamped lot code',
      batchNumberFormat: 'LOT: [A-Z0-9]{7}',
      expiryFormat: 'EXP: MM/YYYY'
    },
    genuineMarkers: [
      'Smooth film-coated tablet inside light-blocking blister pack',
      'Sharp batch stamp with clear mg dosage',
      'Zero bitter broken powder inside blister pocket'
    ],
    counterfeitWarnings: [
      'Darkened brown tablets (sign of heat/light degradation into toxic epianhydrotetracycline)',
      'Clear unshielded plastic bags',
      'Missing strength imprint'
    ],
    quantumAffinityIndex: 94.5,
    isVeterinary: true,
    targetSpecies: ['Dogs', 'Cats', 'Poultry & Birds'],
    speciesSafetyNotes: [
      'FELINE SAFETY: Always follow tablet with 3-5 mL of water or a moist treat in cats so pill does not lodge in esophagus and cause ulceration.',
      'Avoid simultaneous dairy or iron supplements which block absorption.'
    ]
  }
];
