// Realistic fictional public procurement intelligence dataset for BidSleuth AI

export const FACTOR_LABELS = [
  { key: 'pricing', label: 'Pricing' },
  { key: 'ownership', label: 'Ownership' },
  { key: 'collusion', label: 'Collusion' },
  { key: 'timeline', label: 'Timeline' },
  { key: 'compliance', label: 'Compliance' },
];

export function getRiskLevel(score) {
  if (score <= 25) return 'EXTRM';
  if (score <= 49) return 'HIGH';
  if (score <= 74) return 'MED';
  return 'LOW';
}

export function getRiskColor(level) {
  switch (level) {
    case 'EXTRM':
      return '#e11d48';
    case 'HIGH':
      return '#f97316';
    case 'MED':
      return '#eab308';
    case 'LOW':
    default:
      return '#10b981';
  }
}

export const VENDORS = [
  {
    id: 'v-vanguard',
    name: 'Vanguard Civil Works',
    initials: 'VC',
    location: 'Rotterdam, Netherlands · Reg #NL-849201',
    tier: 1,
    cluster: 'focal',
    nodeColor: '#ef4461',
    nodeSize: 18,
    iScore: 10,
    riskLevel: 'EXTRM',
    benchmarkDelta: 'i-Score 62 pts below sector benchmark',
    restrictions: 'Debarment Review',
    contractVolume: '$48.4M',
    tendersWon: 11,
    sharedEntities: 7,
    summary:
      'Vanguard Civil Works acts as lead prime contractor across four Metro Transit Corridor packages. Graph analysis detected shared registered agent addresses, mirrored bid line-item ratios, and sequential post-award subcontracts routed to shell affiliates.',
    factors: {
      pricing: {
        score: 10,
        explanation:
          'Unit asphalt and structural steel pricing sits 28.4% above regional median while clustering within 0.29% of losing cover bids.',
      },
      ownership: {
        score: 22,
        explanation:
          'Shares beneficial controller (E. Vance) and PO Box 419-B with two competing Tier-1 bidders: Boreal Concrete and Cairn Logistics.',
      },
      collusion: {
        score: 14,
        explanation:
          'Bid rotation sequence detected across 6 consecutive municipal roadworks tenders between Q1 2025 and Q3 2026.',
      },
      timeline: {
        score: 38,
        explanation:
          'Submitted 412-page technical dossier 11 minutes after an unscheduled addendum shortened qualification deadlines.',
      },
      compliance: {
        score: 64,
        explanation:
          'ISO-9001 safety filings current, but beneficial ownership disclosure Annex C omits two offshore holding layers.',
      },
    },
    evidenceRefs: [
      { docId: 'doc-1', label: 'RFP-2026-041 §4.2 (p. 14)', anomalyId: 'anom-1' },
      { docId: 'doc-2', label: 'Bid Matrix Annex B (p. 7)', anomalyId: 'anom-2' },
    ],
  },
  {
    id: 'v-boreal',
    name: 'Boreal Concrete Corp',
    initials: 'BC',
    location: 'Antwerp, Belgium · Reg #BE-330194',
    tier: 1,
    cluster: 'upper-left',
    nodeColor: '#f3a833',
    nodeSize: 18,
    iScore: 34,
    riskLevel: 'HIGH',
    benchmarkDelta: 'i-Score 38 pts below sector benchmark',
    restrictions: 'Enhanced Monitoring',
    contractVolume: '$21.7M',
    tendersWon: 4,
    sharedEntities: 5,
    summary:
      'Boreal Concrete Corp submitted identical typographical errors in technical methodology Section 3.4 alongside Vanguard Civil Works and withdrew twice immediately prior to best-and-final-offer rounds.',
    factors: {
      pricing: {
        score: 41,
        explanation: 'Submitted non-competitive ceiling quotes 14–19% above engineer estimates on 3 of 4 bids.',
      },
      ownership: {
        score: 24,
        explanation: 'Co-registered director phone line and payroll processor shared with Vanguard Civil Works.',
      },
      collusion: {
        score: 19,
        explanation: 'Identical PDF author metadata (Creator: K.Lindqvist-WS04) found in cover bid submissions.',
      },
      timeline: {
        score: 58,
        explanation: 'Bid bond issued within 4 minutes of primary competitor bond by the same regional branch.',
      },
      compliance: {
        score: 79,
        explanation: 'Tax clearance and environmental permits verified without outstanding liens.',
      },
    },
    evidenceRefs: [
      { docId: 'doc-2', label: 'Bid Matrix Annex B (p. 7)', anomalyId: 'anom-2' },
      { docId: 'doc-3', label: 'Subcontract Ledger (p. 19)', anomalyId: 'anom-4' },
    ],
  },
  {
    id: 'v-cairn',
    name: 'Cairn Logistics LLC',
    initials: 'CL',
    location: 'Duisburg, Germany · Reg #DE-912044',
    tier: 1,
    cluster: 'lower-left',
    nodeColor: '#f3a833',
    nodeSize: 17,
    iScore: 28,
    riskLevel: 'HIGH',
    benchmarkDelta: 'i-Score 44 pts below sector benchmark',
    restrictions: 'Payment Hold Flag',
    contractVolume: '$16.9M',
    tendersWon: 3,
    sharedEntities: 4,
    summary:
      'Haulage and heavy freight subcontractor receiving 34% of pass-through invoices from Vanguard despite employing only 4 declared full-time personnel in statutory filings.',
    factors: {
      pricing: {
        score: 36,
        explanation: 'Day-rate equipment charges exceed audited fleet leasing benchmarks by 42%.',
      },
      ownership: {
        score: 21,
        explanation: '85% equity held by a holding trust formed 19 days before RFP-2026-041 publication.',
      },
      collusion: {
        score: 31,
        explanation: 'Subcontracted without competitive secondary quotes under emergency waiver clause 9.1.',
      },
      timeline: {
        score: 45,
        explanation: 'Invoice milestones billed prior to municipal site inspection sign-off.',
      },
      compliance: {
        score: 52,
        explanation: 'Missing heavy-vehicle insurance certificate updates for Q2 2026.',
      },
    },
    evidenceRefs: [
      { docId: 'doc-3', label: 'Subcontract Ledger (p. 19)', anomalyId: 'anom-4' },
    ],
  },
  {
    id: 'v-helios',
    name: 'Helios Asphalt Group',
    initials: 'HA',
    location: 'Eindhoven, Netherlands · Reg #NL-552810',
    tier: 1,
    cluster: 'upper-left',
    nodeColor: '#f3a833',
    nodeSize: 20,
    iScore: 54,
    riskLevel: 'MED',
    benchmarkDelta: 'i-Score 18 pts below sector benchmark',
    restrictions: 'No restrictions',
    contractVolume: '$31.2M',
    tendersWon: 7,
    sharedEntities: 3,
    summary:
      'Established regional paving supplier with legitimate plant capacity, though geographic bid allocation patterns suggest tacit market-splitting with Vanguard along North-South highway districts.',
    factors: {
      pricing: {
        score: 52,
        explanation: 'Competitive pricing in District North; consistently 18% higher when bidding District South.',
      },
      ownership: {
        score: 82,
        explanation: 'Transparent family-owned corporate registry with 28-year operating history.',
      },
      collusion: {
        score: 39,
        explanation: 'Never undercuts Vanguard in District South across 14 observed tender cycles.',
      },
      timeline: {
        score: 74,
        explanation: 'Standard pre-qualification and bid submission lead times.',
      },
      compliance: {
        score: 88,
        explanation: 'Full ESG, labor safety, and emissions compliance verified.',
      },
    },
    evidenceRefs: [
      { docId: 'doc-1', label: 'RFP-2026-041 §4.2 (p. 14)', anomalyId: 'anom-1' },
    ],
  },
  {
    id: 'v-kestrel',
    name: 'Kestrel Rail Systems',
    initials: 'KR',
    location: 'Munich, Germany · Reg #DE-408712',
    tier: 1,
    cluster: 'upper-mid',
    nodeColor: '#a3be5d',
    nodeSize: 16,
    iScore: 77,
    riskLevel: 'LOW',
    benchmarkDelta: 'i-Score 5 pts above sector benchmark',
    restrictions: 'No restrictions',
    contractVolume: '$26.5M',
    tendersWon: 5,
    sharedEntities: 1,
    summary:
      'Specialized signaling and interlocking manufacturer. Independent ownership verified; minor exposure stems solely from a single Tier-2 telemetry component sourced through Apex Telemetry.',
    factors: {
      pricing: { score: 81, explanation: 'Unit pricing aligns within 2.1% of independent engineering cost index.' },
      ownership: { score: 90, explanation: 'Publicly audited parent entity with zero undisclosed shell links.' },
      collusion: { score: 78, explanation: 'Healthy competitive win-loss variance across 19 public tenders.' },
      timeline: { score: 72, explanation: 'Compliant submission history with documented technical clarifications.' },
      compliance: { score: 85, explanation: 'All EU rail safety and anti-bribery certifications active.' },
    },
    evidenceRefs: [{ docId: 'doc-4', label: 'Signaling Spec Audit (p. 3)', anomalyId: 'anom-5' }],
  },
  {
    id: 'v-apex',
    name: 'Apex Telemetry Ltd',
    initials: 'AT',
    location: 'Tallinn, Estonia · Reg #EE-119084',
    tier: 1,
    cluster: 'upper-mid',
    nodeColor: '#f05a4f',
    nodeSize: 14,
    iScore: 18,
    riskLevel: 'EXTRM',
    benchmarkDelta: 'i-Score 54 pts below sector benchmark',
    restrictions: 'Spec Lockout Alert',
    contractVolume: '$9.4M',
    tendersWon: 6,
    sharedEntities: 4,
    summary:
      'Proprietary SCADA sensor vendor named implicitly via brand-locked technical specifications in Lot 4. Three competing prime contractors were forced to source through Apex at a 310% markup.',
    factors: {
      pricing: { score: 15, explanation: 'Single-source telemetry module priced at $14,800/unit vs $3,600 open-spec equivalent.' },
      ownership: { score: 29, explanation: 'Former procurement technical advisor joined Apex advisory board 6 months before RFP.' },
      collusion: { score: 16, explanation: 'Exact firmware model string pasted verbatim into tender Section 7.3.' },
      timeline: { score: 42, explanation: 'Sole bidder meeting 14-day delivery clause inserted in Addendum 2.' },
      compliance: { score: 57, explanation: 'Pending conflict-of-interest disclosure inquiry.' },
    },
    evidenceRefs: [{ docId: 'doc-4', label: 'Signaling Spec Audit (p. 3)', anomalyId: 'anom-5' }],
  },
  {
    id: 'v-nordic',
    name: 'Nordic Steel Fabrication',
    initials: 'NS',
    location: 'Gothenburg, Sweden · Reg #SE-661209',
    tier: 1,
    cluster: 'lower-mid',
    nodeColor: '#a3be5d',
    nodeSize: 17,
    iScore: 83,
    riskLevel: 'LOW',
    benchmarkDelta: 'i-Score 11 pts above sector benchmark',
    restrictions: 'No restrictions',
    contractVolume: '$19.8M',
    tendersWon: 4,
    sharedEntities: 0,
    summary:
      'Primary structural girder fabricator with transparent mill certificates and zero anomalous co-bidding patterns. Consistently challenges incumbent pricing.',
    factors: {
      pricing: { score: 86, explanation: 'Transparent steel index pass-through pricing verified against LME benchmarks.' },
      ownership: { score: 92, explanation: 'Clean Nordic registry ownership with full UBO verification.' },
      collusion: { score: 84, explanation: 'Zero overlapping personnel, IP addresses, or bid templates with peers.' },
      timeline: { score: 79, explanation: 'All bids lodged well ahead of electronic portal cutoffs.' },
      compliance: { score: 89, explanation: 'Full EN-1090 structural compliance and sustainability audits.' },
    },
    evidenceRefs: [],
  },
  {
    id: 'v-delta',
    name: 'Delta Bridge Partners',
    initials: 'DB',
    location: 'Lyon, France · Reg #FR-772310',
    tier: 1,
    cluster: 'lower-left',
    nodeColor: '#f3a833',
    nodeSize: 16,
    iScore: 47,
    riskLevel: 'HIGH',
    benchmarkDelta: 'i-Score 25 pts below sector benchmark',
    restrictions: 'Split-PO Warning',
    contractVolume: '$12.3M',
    tendersWon: 9,
    sharedEntities: 2,
    summary:
      'Awarded nine consecutive maintenance contracts just 2–4% below the $1.5M mandatory open-tender threshold, indicating deliberate contract splitting.',
    factors: {
      pricing: { score: 49, explanation: 'Nine invoices cluster between $1.43M and $1.48M within a 90-day window.' },
      ownership: { score: 66, explanation: 'Independent French SAS entity; minor overlap via shared external auditor.' },
      collusion: { score: 44, explanation: 'Direct-award justifications cite identical urgency boilerplate.' },
      timeline: { score: 31, explanation: 'Four POs issued on the same fiscal Friday prior to threshold audit.' },
      compliance: { score: 74, explanation: 'Safety & engineering licenses valid.' },
    },
    evidenceRefs: [{ docId: 'doc-3', label: 'Subcontract Ledger (p. 19)', anomalyId: 'anom-6' }],
  },
  {
    id: 'v-sable',
    name: 'Sable Electrics',
    initials: 'SE',
    location: 'Milan, Italy · Reg #IT-209441',
    tier: 1,
    cluster: 'lower-mid',
    nodeColor: '#a3be5d',
    nodeSize: 15,
    iScore: 79,
    riskLevel: 'LOW',
    benchmarkDelta: 'i-Score 7 pts above sector benchmark',
    restrictions: 'No restrictions',
    contractVolume: '$14.1M',
    tendersWon: 3,
    sharedEntities: 1,
    summary:
      'Traction power and substation contractor showing healthy price variance and verifiable field engineering capacity.',
    factors: {
      pricing: { score: 78, explanation: 'Bid margins consistent with industry norm of 7–9%.' },
      ownership: { score: 85, explanation: 'Verified corporate structure.' },
      collusion: { score: 80, explanation: 'No suspicious co-bidding clusters detected.' },
      timeline: { score: 76, explanation: 'Submitted full clarifications during standard Q&A window.' },
      compliance: { score: 82, explanation: 'Compliant tax and social contribution records.' },
    },
    evidenceRefs: [],
  },
  {
    id: 'v-vespera',
    name: 'Vespera Engineering',
    initials: 'VE',
    location: 'Vienna, Austria · Reg #AT-519003',
    tier: 1,
    cluster: 'upper-left',
    nodeColor: '#a3be5d',
    nodeSize: 14,
    iScore: 67,
    riskLevel: 'MED',
    benchmarkDelta: 'i-Score 5 pts below sector benchmark',
    restrictions: 'No restrictions',
    contractVolume: '$11.6M',
    tendersWon: 2,
    sharedEntities: 2,
    summary:
      'Geotechnical consulting firm frequently engaged as Tier-1 design partner on both winning and losing consortia, raising mild information-leakage risk.',
    factors: {
      pricing: { score: 71, explanation: 'Consulting fees fall within standard engineering fee scales.' },
      ownership: { score: 79, explanation: 'Employee-owned partnership.' },
      collusion: { score: 54, explanation: 'Cross-consortium staffing overlap observed in Lot 2 and Lot 5.' },
      timeline: { score: 69, explanation: 'Standard delivery timelines.' },
      compliance: { score: 84, explanation: 'Full professional indemnity coverage.' },
    },
    evidenceRefs: [],
  },
  {
    id: 'v-orion',
    name: 'Orion Signaling BV',
    initials: 'OS',
    location: 'Utrecht, Netherlands · Reg #NL-773120',
    tier: 1,
    cluster: 'upper-mid',
    nodeColor: '#a3be5d',
    nodeSize: 15,
    iScore: 74,
    riskLevel: 'LOW',
    benchmarkDelta: 'i-Score 2 pts above sector benchmark',
    restrictions: 'No restrictions',
    contractVolume: '$15.0M',
    tendersWon: 3,
    sharedEntities: 1,
    summary:
      'Control-room integration partner demonstrating competitive bidding behavior and independent supply chain sourcing.',
    factors: {
      pricing: { score: 75, explanation: 'Within 4% of lowest qualified bid.' },
      ownership: { score: 84, explanation: 'Clear Dutch chamber of commerce filings.' },
      collusion: { score: 72, explanation: 'Independent bidding history.' },
      timeline: { score: 71, explanation: 'On-time milestone completion.' },
      compliance: { score: 80, explanation: 'ISO-27001 certified.' },
    },
    evidenceRefs: [],
  },
  {
    id: 'v-solstice',
    name: 'Solstice Earthworks',
    initials: 'SO',
    location: 'Prague, Czechia · Reg #CZ-641209',
    tier: 1,
    cluster: 'lower-left',
    nodeColor: '#f3a833',
    nodeSize: 15,
    iScore: 59,
    riskLevel: 'MED',
    benchmarkDelta: 'i-Score 13 pts below sector benchmark',
    restrictions: 'Under Review',
    contractVolume: '$8.9M',
    tendersWon: 2,
    sharedEntities: 2,
    summary:
      'Excavation contractor exhibiting unusually rapid post-award change orders (+27% contract value expansion within 60 days of award).',
    factors: {
      pricing: { score: 48, explanation: 'Low initial base bid offset by high-margin soil remediation change orders.' },
      ownership: { score: 72, explanation: 'Registered regional entity with identifiable directors.' },
      collusion: { score: 61, explanation: 'Occasional joint-venture tie-ins with Boreal Concrete.' },
      timeline: { score: 58, explanation: 'Change orders approved without secondary market check.' },
      compliance: { score: 68, explanation: 'Environmental disposal logs pending quarterly audit.' },
    },
    evidenceRefs: [{ docId: 'doc-1', label: 'RFP-2026-041 §4.2 (p. 14)', anomalyId: 'anom-3' }],
  },
];

export const AUTHORITY_HUB = {
  id: 'hub-authority',
  name: 'Metro Transit Authority',
  shortName: 'MTA',
  initials: 'MT',
  location: 'Public Contracting Authority · Sector: Transport Infrastructure',
  tier: 0,
  iScore: 62,
  riskLevel: 'MED',
  benchmarkDelta: 'Portfolio integrity index: 62 / 100',
  restrictions: 'Active Audit Mandate',
  summary:
    'Focal contracting authority overseeing $244.8M across 14 active civil, rail, and telemetry procurement packages. AI surveillance flagged 1 high-severity bid rotation cluster and 2 sole-source specification locks.',
  factors: {
    pricing: { score: 54, explanation: 'Average winning bid sits 6.8% above independent pre-tender estimates.' },
    ownership: { score: 49, explanation: '38% of Tier-1 awards show at least one indirect UBO or agent overlap.' },
    collusion: { score: 42, explanation: 'Elevated bid-clustering concentration in District South roadworks.' },
    timeline: { score: 68, explanation: '3 shortened addendum windows recorded over last 12 months.' },
    compliance: { score: 81, explanation: 'Open contracting data standard (OCDS) publication 94% complete.' },
  },
  evidenceRefs: [{ docId: 'doc-1', label: 'RFP-2026-041 §4.2 (p. 14)', anomalyId: 'anom-1' }],
};

export const PDF_DOCUMENTS = [
  {
    id: 'doc-1',
    fileName: 'RFP-2026-041_Metro_Corridor_Lot4.pdf',
    tenderId: 'TND-2026-041',
    uploadedAt: '2026-11-26 14:22',
    pages: 84,
    size: '4.8 MB',
    status: 'Analyzed',
    riskScore: 14,
    riskLevel: 'EXTRM',
    entitiesExtracted: ['Vanguard Civil Works', 'Helios Asphalt Group', 'Solstice Earthworks'],
    contractValue: '$64.2M',
    clauses: [
      {
        id: 'c-101',
        page: 14,
        section: '§4.2 Technical Qualification',
        severity: 'EXTRM',
        title: 'Restrictive Asphalt Batch-Plant Proximity Clause',
        excerpt:
          '"Bidders must demonstrate active ownership of an ISO-hot-mix batching facility within 14.5 km radial distance of South Depot Gate B prior to submission."',
        aiExplanation:
          'Only Vanguard Civil Works and Helios Asphalt satisfy the 14.5 km radius; 6 qualified national contractors were disqualified at pre-screen.',
        linkedVendorId: 'v-vanguard',
      },
      {
        id: 'c-102',
        page: 38,
        section: '§9.1 Post-Award Variation',
        severity: 'HIGH',
        title: 'Uncapped Subsoil Remediation Unit Rate',
        excerpt:
          '"Unforeseen geotechnical stabilization shall be billed at Contractor Schedule B rates without cap or secondary competitive quote."',
        aiExplanation:
          'Mirrors change-order mechanism exploited by Solstice Earthworks in 2025 package TND-2025-118 (+27% price escalation).',
        linkedVendorId: 'v-solstice',
      },
    ],
  },
  {
    id: 'doc-2',
    fileName: 'Bid_Evaluation_Matrix_Package_B.pdf',
    tenderId: 'TND-2026-041',
    uploadedAt: '2026-11-26 16:05',
    pages: 32,
    size: '2.1 MB',
    status: 'Analyzed',
    riskScore: 19,
    riskLevel: 'EXTRM',
    entitiesExtracted: ['Vanguard Civil Works', 'Boreal Concrete Corp'],
    contractValue: '$48.4M',
    clauses: [
      {
        id: 'c-201',
        page: 7,
        section: 'Annex B — Line-Item Comparison',
        severity: 'EXTRM',
        title: 'Mirrored Typographical & Formula Artifact',
        excerpt:
          'Boreal Concrete Corp and Vanguard Civil Works both list "Prestressed Culvert Type-IV (420mm)" with identical rounding anomaly ($1,412.73) across 19 sub-items.',
        aiExplanation:
          'Probability of independent derivation < 0.001%. PDF XMP metadata links both documents to workstation K.Lindqvist-WS04.',
        linkedVendorId: 'v-boreal',
      },
    ],
  },
  {
    id: 'doc-3',
    fileName: 'Q3_Subcontractor_Disbursement_Ledger.pdf',
    tenderId: 'TND-2026-019',
    uploadedAt: '2026-11-25 09:48',
    pages: 56,
    size: '3.4 MB',
    status: 'Analyzed',
    riskScore: 28,
    riskLevel: 'HIGH',
    entitiesExtracted: ['Cairn Logistics LLC', 'Delta Bridge Partners', 'Boreal Concrete Corp'],
    contractValue: '$29.2M',
    clauses: [
      {
        id: 'c-301',
        page: 19,
        section: 'Schedule D — Tier-2 Pass-Throughs',
        severity: 'HIGH',
        title: 'Shell Subcontractor Workforce Mismatch',
        excerpt:
          '"Cairn Logistics LLC invoiced $5.82M for 18-axle heavy haulage across 140 shift-days; statutory registry reports 4 employees and 0 owned tractors."',
        aiExplanation:
          'High likelihood of phantom subcontracting / pass-through billing channel connected to Vanguard beneficial owners.',
        linkedVendorId: 'v-cairn',
      },
      {
        id: 'c-302',
        page: 41,
        section: 'Schedule F — Direct Purchase Orders',
        severity: 'HIGH',
        title: 'Nine POs Clustered Just Below $1.50M Threshold',
        excerpt:
          '"PO-881 through PO-889 issued to Delta Bridge Partners between $1.43M and $1.48M for contiguous viaduct deck segments."',
        aiExplanation:
          'Classic contract splitting to bypass mandatory public competitive tender threshold ($1.50M).',
        linkedVendorId: 'v-delta',
      },
    ],
  },
  {
    id: 'doc-4',
    fileName: 'Lot4_Signaling_Technical_Specification.pdf',
    tenderId: 'TND-2026-052',
    uploadedAt: '2026-11-24 18:10',
    pages: 44,
    size: '1.9 MB',
    status: 'Analyzed',
    riskScore: 21,
    riskLevel: 'EXTRM',
    entitiesExtracted: ['Apex Telemetry Ltd', 'Kestrel Rail Systems'],
    contractValue: '$18.6M',
    clauses: [
      {
        id: 'c-401',
        page: 3,
        section: '§7.3 Field Telemetry Protocol',
        severity: 'EXTRM',
        title: 'Proprietary Firmware String Tailoring',
        excerpt:
          '"RTU units must natively execute AX-994-Proprietary-Sync v4.2 handshake without protocol gateway adaptation."',
        aiExplanation:
          'String matches Apex Telemetry Ltd marketing sheet verbatim, locking out open-standard IEC-61850 hardware at 310% price premium.',
        linkedVendorId: 'v-apex',
      },
    ],
  },
];

export const ANOMALIES = [
  {
    id: 'anom-1',
    title: 'Bid Rotation & Geographic Market Allocation',
    type: 'Bid Rotation',
    severity: 'EXTRM',
    confidence: 96,
    tenderId: 'TND-2026-041',
    vendorId: 'v-vanguard',
    vendorName: 'Vanguard Civil Works',
    detectedAt: '2026-11-26',
    status: 'Verified',
    exposure: '$48.4M',
    summary:
      'Alternating winning pattern between Vanguard Civil Works and Helios Asphalt across 6 sequential infrastructure lots with losing bids clustering within 0.34% variance.',
    evidenceDocId: 'doc-1',
    evidencePage: 'p. 14 (§4.2)',
    attributions: [
      { label: 'Bid Spread Variance', weight: 94, detail: '0.29%–0.34% spread across 6 tenders' },
      { label: 'District Exclusivity', weight: 88, detail: '100% win partition North vs. South' },
      { label: 'Geo-Proximity Clause', weight: 82, detail: '14.5 km batch-plant restriction' },
    ],
  },
  {
    id: 'anom-2',
    title: 'Shared Author Metadata & Cover Bid Artifacts',
    type: 'Cover Bidding',
    severity: 'EXTRM',
    confidence: 98,
    tenderId: 'TND-2026-041',
    vendorId: 'v-boreal',
    vendorName: 'Boreal Concrete Corp',
    detectedAt: '2026-11-26',
    status: 'Under Review',
    exposure: '$21.7M',
    summary:
      'Competing bid PDFs from Vanguard and Boreal share identical XMP workstation signature (K.Lindqvist-WS04) and identical typographical errors in Section 3.4.',
    evidenceDocId: 'doc-2',
    evidencePage: 'p. 7 (Annex B)',
    attributions: [
      { label: 'PDF XMP Fingerprint', weight: 99, detail: 'Identical author & software build hash' },
      { label: 'Line-Item Rounding', weight: 91, detail: '19 identical non-standard unit fractions' },
      { label: 'Shared Registry Agent', weight: 76, detail: 'PO Box 419-B overlap' },
    ],
  },
  {
    id: 'anom-5',
    title: 'Tailored Proprietary Telemetry Specification Lock',
    type: 'Tailored Specs',
    severity: 'EXTRM',
    confidence: 94,
    tenderId: 'TND-2026-052',
    vendorId: 'v-apex',
    vendorName: 'Apex Telemetry Ltd',
    detectedAt: '2026-11-25',
    status: 'Open',
    exposure: '$9.4M',
    summary:
      'Mandatory proprietary firmware handshake string restricts Lot 4 telemetry sourcing to a single vendor with a revolving-door advisor link.',
    evidenceDocId: 'doc-4',
    evidencePage: 'p. 3 (§7.3)',
    attributions: [
      { label: 'Verbatim Spec Match', weight: 95, detail: '98% cosine similarity to vendor datasheet' },
      { label: 'Unit Price Markup', weight: 89, detail: '310% above open IEC-61850 equivalents' },
      { label: 'Revolving Door Link', weight: 84, detail: 'Advisor transition < 6 months prior' },
    ],
  },
  {
    id: 'anom-4',
    title: 'Phantom Tier-2 Subcontractor Workforce Mismatch',
    type: 'Phantom Subcontracting',
    severity: 'HIGH',
    confidence: 89,
    tenderId: 'TND-2026-019',
    vendorId: 'v-cairn',
    vendorName: 'Cairn Logistics LLC',
    detectedAt: '2026-11-25',
    status: 'Under Review',
    exposure: '$5.8M',
    summary:
      'Cairn Logistics billed $5.82M in heavy fleet haulage despite declaring 4 employees and 0 registered commercial vehicles.',
    evidenceDocId: 'doc-3',
    evidencePage: 'p. 19 (Schedule D)',
    attributions: [
      { label: 'Headcount vs. Billing', weight: 92, detail: '$1.45M revenue per declared employee' },
      { label: 'Trust Incorporation', weight: 83, detail: 'Formed 19 days before RFP launch' },
      { label: 'Waiver Bypass', weight: 74, detail: 'Awarded under emergency clause 9.1' },
    ],
  },
  {
    id: 'anom-6',
    title: 'Threshold-Evading Contract Splitting (9 POs)',
    type: 'Contract Splitting',
    severity: 'HIGH',
    confidence: 91,
    tenderId: 'TND-2026-019',
    vendorId: 'v-delta',
    vendorName: 'Delta Bridge Partners',
    detectedAt: '2026-11-24',
    status: 'Open',
    exposure: '$13.1M',
    summary:
      'Nine contiguous maintenance purchase orders issued between $1.43M and $1.48M — systematically staying 1.3%–4.6% below the $1.50M open-bid mandate.',
    evidenceDocId: 'doc-3',
    evidencePage: 'p. 41 (Schedule F)',
    attributions: [
      { label: 'Threshold Clustering', weight: 96, detail: '9/9 POs within $70k under $1.50M cap' },
      { label: 'Contiguous Asset IDs', weight: 85, detail: 'Sequential viaduct spans 12–20' },
      { label: 'Same-Day Approval', weight: 78, detail: '4 POs signed within 2 hours' },
    ],
  },
  {
    id: 'anom-3',
    title: 'Post-Award Change Order Escalation Spike',
    type: 'Price Anomaly',
    severity: 'MED',
    confidence: 78,
    tenderId: 'TND-2025-118',
    vendorId: 'v-solstice',
    vendorName: 'Solstice Earthworks',
    detectedAt: '2026-11-22',
    status: 'Open',
    exposure: '$2.4M',
    summary:
      'Base contract expanded 27% via non-competitive geotechnical variation orders within 60 days of contract execution.',
    evidenceDocId: 'doc-1',
    evidencePage: 'p. 38 (§9.1)',
    attributions: [
      { label: 'Variation Ratio', weight: 82, detail: '+27% vs. 6% agency baseline' },
      { label: 'Uncapped Rate Card', weight: 74, detail: 'Schedule B bypasses market check' },
      { label: 'JV Overlap', weight: 61, detail: 'Shared equipment lease with Boreal' },
    ],
  },
];

export const INVESTIGATION_REPORTS = [
  {
    id: 'rep-1',
    code: 'CASE-2026-041-A',
    title: 'Metro Corridor Lot 4 — Collusive Bidding & Pass-Through Network',
    leadInvestigator: 'Elena Rostova, CFE',
    status: 'Escalated to Oversight',
    riskLevel: 'EXTRM',
    iScore: 12,
    totalExposure: '$70.1M',
    updatedAt: '2026-11-26 17:40',
    primaryVendorId: 'v-vanguard',
    linkedAnomalies: ['anom-1', 'anom-2', 'anom-4'],
    linkedDocs: ['doc-1', 'doc-2', 'doc-3'],
    executiveSummary:
      'Cross-referencing tender PDF metadata, corporate registries, and Tier-2 disbursement ledgers reveals a coordinated bid-rotation and cover-bidding ring centered on Vanguard Civil Works, Boreal Concrete Corp, and Cairn Logistics LLC.',
    findings: [
      {
        id: 'f-1',
        claim: 'Competing bids shared identical workstation authoring metadata and rounding anomalies.',
        citation: 'Bid_Evaluation_Matrix_Package_B.pdf · Annex B (p. 7)',
        docId: 'doc-2',
        page: 7,
        confidence: '98%',
      },
      {
        id: 'f-2',
        claim: 'Technical qualification radius (14.5 km) excluded 6 qualified out-of-district competitors.',
        citation: 'RFP-2026-041_Metro_Corridor_Lot4.pdf · §4.2 (p. 14)',
        docId: 'doc-1',
        page: 14,
        confidence: '96%',
      },
      {
        id: 'f-3',
        claim: '$5.82M routed to Cairn Logistics LLC despite 4 declared staff and zero fleet assets.',
        citation: 'Q3_Subcontractor_Disbursement_Ledger.pdf · Schedule D (p. 19)',
        docId: 'doc-3',
        page: 19,
        confidence: '89%',
      },
    ],
    timeline: [
      { date: '2026-08-14', event: 'Cairn Logistics holding trust incorporated 19 days prior to RFP release.' },
      { date: '2026-09-02', event: 'RFP-2026-041 published with 14.5 km batch-plant proximity constraint.' },
      { date: '2026-09-29', event: 'Vanguard and Boreal upload bid PDFs sharing XMP author K.Lindqvist-WS04.' },
      { date: '2026-10-18', event: 'Award granted to Vanguard ($48.4M); emergency subcontract waiver invoked for Cairn.' },
    ],
    notes:
      'Recommend immediate suspension of Disbursement Tranche 3 pending beneficial ownership subpoena for PO Box 419-B entities.',
  },
  {
    id: 'rep-2',
    code: 'CASE-2026-052-B',
    title: 'Lot 4 Signaling — Tailored Specification & Single-Source Markup',
    leadInvestigator: 'Marcus Chen, Procurement Audit',
    status: 'Active Investigation',
    riskLevel: 'EXTRM',
    iScore: 18,
    totalExposure: '$18.6M',
    updatedAt: '2026-11-25 19:15',
    primaryVendorId: 'v-apex',
    linkedAnomalies: ['anom-5'],
    linkedDocs: ['doc-4'],
    executiveSummary:
      'Lot 4 signaling specifications contain proprietary RTU protocol strings exclusively fulfilled by Apex Telemetry Ltd, inflating subsystem costs by 310% across all prime bidders.',
    findings: [
      {
        id: 'f-4',
        claim: 'Section 7.3 mandates proprietary AX-994-Proprietary-Sync v4.2 firmware without equivalents.',
        citation: 'Lot4_Signaling_Technical_Specification.pdf · §7.3 (p. 3)',
        docId: 'doc-4',
        page: 3,
        confidence: '94%',
      },
    ],
    timeline: [
      { date: '2026-05-10', event: 'Former technical spec consultant joins Apex Telemetry advisory board.' },
      { date: '2026-11-04', event: 'Lot 4 RFP addendum shortens delivery window to 14 days.' },
    ],
    notes:
      'Request technical review committee to re-issue Addendum 3 allowing IEC-61850 open protocol gateways.',
  },
  {
    id: 'rep-3',
    code: 'CASE-2026-019-C',
    title: 'Viaduct Maintenance — Threshold-Evading Contract Splitting',
    leadInvestigator: 'Elena Rostova, CFE',
    status: 'Draft Audit Memo',
    riskLevel: 'HIGH',
    iScore: 47,
    totalExposure: '$13.1M',
    updatedAt: '2026-11-24 11:05',
    primaryVendorId: 'v-delta',
    linkedAnomalies: ['anom-6'],
    linkedDocs: ['doc-3'],
    executiveSummary:
      'Nine consecutive purchase orders awarded to Delta Bridge Partners for contiguous viaduct segments cluster between $1.43M and $1.48M to circumvent $1.50M open-bidding rules.',
    findings: [
      {
        id: 'f-5',
        claim: 'PO-881 through PO-889 exhibit statistically improbable clustering below statutory threshold.',
        citation: 'Q3_Subcontractor_Disbursement_Ledger.pdf · Schedule F (p. 41)',
        docId: 'doc-3',
        page: 41,
        confidence: '91%',
      },
    ],
    timeline: [
      { date: '2026-10-03', event: 'Four contiguous viaduct POs signed on same fiscal Friday.' },
      { date: '2026-11-12', event: 'Automated threshold detector flags 9-PO cluster.' },
    ],
    notes: 'Consolidate remaining viaduct spans into unified competitive solicitation for FY2027.',
  },
];

// Helper to deterministically generate concentric orbital tier nodes matching the reference screenshot
export function buildGraphTopology(mode = 'supplier-buyer') {
  // Center coordinates in React Flow space
  const HUB_X = 480;
  const HUB_Y = 300;

  const nodes = [];
  const edges = [];

  // 1. Focal Authority Hub ("MTA" / "You" white circle)
  nodes.push({
    id: AUTHORITY_HUB.id,
    type: 'hubNode',
    position: { x: HUB_X - 16, y: HUB_Y - 16 },
    data: { entity: AUTHORITY_HUB, label: 'MTA' },
    draggable: true,
  });

  // 2. Focal Flagged Crimson Vendor on far left (exact position of "Accuride Corporation" in reference!)
  const vanguard = VENDORS.find((v) => v.id === 'v-vanguard');
  nodes.push({
    id: vanguard.id,
    type: 'focalVendorNode',
    position: { x: 68, y: HUB_Y - 9 },
    data: { entity: vanguard },
    draggable: true,
  });

  // 3. Upper & Lower Tier-1 Vendor Pods (amber / olive / coral nodes between focal vendor and hub)
  const podCoordinates = {
    'v-boreal': { x: 300, y: 175 },
    'v-helios': { x: 315, y: 215 },
    'v-vespera': { x: 342, y: 242 },
    'v-cairn': { x: 295, y: 360 },
    'v-delta': { x: 325, y: 398 },
    'v-solstice': { x: 350, y: 342 },
    'v-kestrel': { x: 405, y: 192 },
    'v-apex': { x: 432, y: 162 },
    'v-orion': { x: 425, y: 235 },
    'v-nordic': { x: 412, y: 365 },
    'v-sable': { x: 438, y: 402 },
  };

  // Extra decorative/cluster Tier-1 satellites to match the rich pod density of the screenshot
  const satelliteSeeds = [
    { id: 'sat-1', x: 326, y: 148, size: 15, color: '#f3a833', parentId: 'v-boreal', label: 'Boreal Quarry SA' },
    { id: 'sat-2', x: 282, y: 205, size: 13, color: '#f3a833', parentId: 'v-helios', label: 'Helios Bitumen' },
    { id: 'sat-3', x: 322, y: 256, size: 13, color: '#a3be5d', parentId: 'v-vespera', label: 'Alpine GeoLab' },
    { id: 'sat-4', x: 348, y: 178, size: 14, color: '#f3a833', parentId: 'v-boreal', label: 'Rhein Precast' },
    { id: 'sat-5', x: 340, y: 208, size: 12, color: '#a3be5d', parentId: 'v-kestrel', label: 'Vectra Cables' },
    { id: 'sat-6', x: 274, y: 392, size: 13, color: '#f3a833', parentId: 'v-cairn', label: 'Cairn Freight Depot' },
    { id: 'sat-7', x: 302, y: 428, size: 14, color: '#f3a833', parentId: 'v-delta', label: 'BridgeTech Lyon' },
    { id: 'sat-8', x: 334, y: 444, size: 12, color: '#f3a833', parentId: 'v-delta', label: 'Viaduct Rigging' },
    { id: 'sat-9', x: 322, y: 364, size: 16, color: '#f3a833', parentId: 'v-solstice', label: 'Solstice Plant #2' },
    { id: 'sat-10', x: 394, y: 222, size: 12, color: '#a3be5d', parentId: 'v-kestrel', label: 'Kestrel Trackworks' },
    { id: 'sat-11', x: 438, y: 202, size: 13, color: '#a3be5d', parentId: 'v-orion', label: 'Orion SCADA' },
    { id: 'sat-12', x: 452, y: 184, size: 11, color: '#a3be5d', parentId: 'v-orion', label: 'Utrecht Sensors' },
    { id: 'sat-13', x: 416, y: 332, size: 14, color: '#a3be5d', parentId: 'v-nordic', label: 'Nordic Mill #3' },
    { id: 'sat-14', x: 394, y: 394, size: 13, color: '#a3be5d', parentId: 'v-nordic', label: 'Baltic Fasteners' },
    { id: 'sat-15', x: 448, y: 372, size: 12, color: '#a3be5d', parentId: 'v-sable', label: 'Sable Transformers' },
    { id: 'sat-16', x: 390, y: 170, size: 11, color: '#a3be5d', parentId: 'v-kestrel', label: 'Bavaria Relays' },
  ];

  VENDORS.filter((v) => v.id !== 'v-vanguard').forEach((vendor) => {
    const pos = podCoordinates[vendor.id] || { x: 360, y: 300 };
    nodes.push({
      id: vendor.id,
      type: 'vendorClusterNode',
      position: { x: pos.x - vendor.nodeSize / 2, y: pos.y - vendor.nodeSize / 2 },
      data: {
        entity: vendor,
        color: vendor.nodeColor,
        size: vendor.nodeSize,
      },
      draggable: true,
    });
  });

  satelliteSeeds.forEach((sat) => {
    const parent = VENDORS.find((v) => v.id === sat.parentId) || vanguard;
    const derivedEntity = {
      ...parent,
      id: sat.id,
      name: sat.label,
      initials: sat.label
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase(),
      summary: `Tier-1 affiliate entity linked to ${parent.name}. Monitored for subcontract pass-throughs and shared equipment billing.`,
    };
    nodes.push({
      id: sat.id,
      type: 'vendorClusterNode',
      position: { x: sat.x - sat.size / 2, y: sat.y - sat.size / 2 },
      data: {
        entity: derivedEntity,
        color: sat.color,
        size: sat.size,
        isSatellite: true,
      },
      draggable: true,
    });
  });

  // 4. Concentric Orbital Tier Rings (Slate inner halo, Plum Tier-2 ring, Outer Tier-3 ring)
  // Matching the exact concentric arc aesthetic from the screenshot!
  const addOrbitalRing = ({ count, rx, ry, startDeg, endDeg, size, fill, stroke, prefix, tier }) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const angle = ((startDeg + t * (endDeg - startDeg)) * Math.PI) / 180;
      const jitterR = ((i * 37) % 13) - 6;
      const x = HUB_X + Math.cos(angle) * (rx + jitterR);
      const y = HUB_Y + Math.sin(angle) * (ry + jitterR * 0.7);
      nodes.push({
        id: `${prefix}-${i}`,
        type: 'orbitalNode',
        position: { x: x - size / 2, y: y - size / 2 },
        data: {
          size,
          fill,
          stroke,
          tier,
          label: `Tier-${tier} Supplier #${100 + i}`,
        },
        selectable: false,
        draggable: false,
      });
    }
  };

  // Inner dark slate arc right of hub (Tier 1 By Exception)
  addOrbitalRing({
    count: 14,
    rx: 76,
    ry: 78,
    startDeg: -72,
    endDeg: 72,
    size: 13,
    fill: '#282a38',
    stroke: '#3c3f54',
    prefix: 't1-slate',
    tier: 1,
  });

  // Tier 2 dense plum/purple crescent halo (upper + right + lower sweep)
  addOrbitalRing({
    count: 42,
    rx: 158,
    ry: 148,
    startDeg: -102,
    endDeg: 102,
    size: 16,
    fill: '#3c174a',
    stroke: '#64247a',
    prefix: 't2-plum-outer',
    tier: 2,
  });
  addOrbitalRing({
    count: 34,
    rx: 132,
    ry: 122,
    startDeg: -96,
    endDeg: 96,
    size: 14,
    fill: '#31133d',
    stroke: '#531e66',
    prefix: 't2-plum-inner',
    tier: 2,
  });

  // Tier 3 vast outer perimeter ring (subtle dark purple beads)
  addOrbitalRing({
    count: 68,
    rx: 268,
    ry: 245,
    startDeg: -175,
    endDeg: 175,
    size: 9,
    fill: '#341540',
    stroke: '#5b2270',
    prefix: 't3-ring',
    tier: 3,
  });

  // Tier Axis Annotations (matching "Tier 1 (By Exception)", "Tier 2", "Tier 3" along center-right axis)
  const tierLabels = [
    { id: 'lbl-t1', x: HUB_X + 36, y: HUB_Y + 6, title: 'Tier 1 (By Exception)', count: '14 / 38 Vendors' },
    { id: 'lbl-t2', x: HUB_X + 132, y: HUB_Y + 6, title: 'Tier 2', count: '76 / 142 Vendors' },
    { id: 'lbl-t3', x: HUB_X + 225, y: HUB_Y + 6, title: 'Tier 3', count: '68 / 410 Entities' },
  ];
  tierLabels.forEach((lbl) => {
    nodes.push({
      id: lbl.id,
      type: 'tierLabelNode',
      position: { x: lbl.x, y: lbl.y },
      data: { title: lbl.title, count: lbl.count },
      selectable: false,
      draggable: false,
    });
  });

  // 5. Edges between Vanguard -> Tier-1 Pods -> Authority Hub
  const vendorEdges = [
    // From Focal Crimson Vanguard to upper & lower pods
    { source: 'v-vanguard', target: 'v-boreal', color: '#e11d48', rel: 'Shared Author / Cover Bid' },
    { source: 'v-vanguard', target: 'v-helios', color: '#e11d48', rel: 'Bid Rotation Ring' },
    { source: 'v-vanguard', target: 'v-vespera', color: '#f59e0b', rel: 'Cross-Consortium Design' },
    { source: 'v-vanguard', target: 'v-cairn', color: '#e11d48', rel: 'Pass-Through Subcontract ($5.8M)' },
    { source: 'v-vanguard', target: 'v-delta', color: '#f59e0b', rel: 'Shared External Auditor' },
    { source: 'v-vanguard', target: 'v-solstice', color: '#e11d48', rel: 'Joint Equipment Lease' },
    { source: 'v-vanguard', target: 'sat-2', color: '#e11d48', rel: 'Affiliate Supply' },
    { source: 'v-vanguard', target: 'sat-6', color: '#e11d48', rel: 'Shared PO Box 419-B' },

    // Mid-mesh interconnections (amber/olive cross-links seen in reference image)
    { source: 'v-boreal', target: 'v-kestrel', color: '#eab308', rel: 'Co-Bidding History' },
    { source: 'v-boreal', target: 'v-apex', color: '#e11d48', rel: 'Forced Telemetry Spec' },
    { source: 'v-helios', target: 'v-orion', color: '#a3be5d', rel: 'Subcontract Interface' },
    { source: 'v-vespera', target: 'v-kestrel', color: '#a3be5d', rel: 'Geotech Advisory' },
    { source: 'v-cairn', target: 'v-nordic', color: '#eab308', rel: 'Heavy Freight Haulage' },
    { source: 'v-solstice', target: 'v-nordic', color: '#a3be5d', rel: 'Site Excavation' },
    { source: 'v-delta', target: 'v-sable', color: '#eab308', rel: 'Viaduct Power Tie-In' },
    { source: 'v-boreal', target: 'sat-1', color: '#f59e0b', rel: 'Subsidiary Plant' },
    { source: 'v-boreal', target: 'sat-4', color: '#f59e0b', rel: 'Precast Supply' },
    { source: 'v-delta', target: 'sat-7', color: '#f59e0b', rel: 'Rigging Subcontract' },
    { source: 'v-solstice', target: 'sat-9', color: '#f59e0b', rel: 'Remediation Fleet' },

    // Connections into Focal Authority Hub ("MTA")
    { source: 'v-kestrel', target: AUTHORITY_HUB.id, color: '#a3be5d', rel: 'Direct Prime Award' },
    { source: 'v-apex', target: AUTHORITY_HUB.id, color: '#e11d48', rel: 'Sole-Source Spec Lock' },
    { source: 'v-orion', target: AUTHORITY_HUB.id, color: '#a3be5d', rel: 'Control Room Contract' },
    { source: 'v-nordic', target: AUTHORITY_HUB.id, color: '#a3be5d', rel: 'Structural Steel Lot' },
    { source: 'v-sable', target: AUTHORITY_HUB.id, color: '#a3be5d', rel: 'Substation Package' },
    { source: 'v-vespera', target: AUTHORITY_HUB.id, color: '#eab308', rel: 'Advisory Package' },
    { source: 'v-solstice', target: AUTHORITY_HUB.id, color: '#eab308', rel: 'Change Order Claims' },
  ];

  vendorEdges.forEach((e, idx) => {
    const highlightForMode =
      mode === 'co-bidding'
        ? e.rel.toLowerCase().includes('bid') || e.rel.toLowerCase().includes('spec')
        : mode === 'ownership'
        ? e.rel.toLowerCase().includes('shared') ||
          e.rel.toLowerCase().includes('subsidiary') ||
          e.rel.toLowerCase().includes('pass-through')
        : true;

    edges.push({
      id: `edge-${idx}`,
      source: e.source,
      target: e.target,
      type: 'procurementEdge',
      data: {
        color: e.color,
        relationship: e.rel,
        dimmed: !highlightForMode,
      },
    });
  });

  return { nodes, edges };
}
