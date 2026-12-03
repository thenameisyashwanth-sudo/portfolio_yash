export interface DoorProject {
  eyebrow: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  tags: string[]
  image?: string
  imageAspect?: string
  imageClass?: string
  github?: string
  live?: string
  internalRoute?: string
  downloadType?: 'report' | 'certificate' | 'resume'
}

export interface DoorRoom {
  id: string
  slug: string
  navLabel: string
  plate: string
  title: string
  tagline: string
  color: string
  colorDark: string
  deliverables: string[]
  introTitle: string
  introSummary: string
  projects: DoorProject[]
  secret?: boolean
}

export interface StoryChapter {
  id: string
  year: string
  when: string
  title: string
  org: string
  isNow?: boolean
  ambient: string
  bullets: string[]
}

export const HERO_FLIP_ROLES = [
  'Full-Stack Developer',
  'ML Engineer',
  'Research Intern',
  'Software Engineer',
]

export const ABILITY_STATS = [
  { name: 'Python & PyTorch', score: 90 },
  { name: 'Full-Stack (React / Node / TS)', score: 88 },
  { name: 'Deep Learning & Vision', score: 86 },
  { name: 'Quantum ML (PennyLane)', score: 84 },
  { name: 'Databases & Systems', score: 85 },
]

export const CORE_TECHNOLOGIES = [
  'Python',
  'PyTorch',
  'PennyLane',
  'TypeScript',
  'React',
  'Node.js',
  'Express',
  'FastAPI',
  'PostgreSQL',
  'Prisma',
  'SQLAlchemy',
  'OpenCV',
  'Scikit-Learn',
  'TensorFlow',
  'Tailwind CSS',
  'WebSockets',
  'Firebase',
  'Streamlit',
  'PySide6',
  'Docker',
  'Vitest',
  'Pytest',
  'Git',
]

export const RELEVANT_COURSEWORK = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming (OOP)',
  'Database Management Systems (DBMS)',
  'Operating Systems',
  'Computer Networks',
  'Compiler Design',
  'Computer Architecture',
  'Software Engineering',
  'Theory of Computation',
  'Quantum Computing',
  'Machine Learning',
  'Deep Learning',
  'Natural Language Processing',
]

export const DOOR_ROOMS: DoorRoom[] = [
  {
    id: 'full-stack',
    slug: '/full-stack',
    navLabel: 'Full-Stack',
    plate: 'Full-Stack Engineer',
    title: 'Full-Stack Development',
    tagline: 'PRODUCTION WEB · ERP · REAL-TIME',
    color: '#22304a',
    colorDark: '#1c2840',
    deliverables: [
      'TypeScript & React web apps',
      'Double-entry ledger & GST ERPs',
      'Real-time WebSocket platforms',
      'PostgreSQL, Prisma & FastAPI',
      'Offline-first mobile PWAs',
    ],
    introTitle: 'Full-Stack Development',
    introSummary:
      'Production-grade web platforms, transactional ERPs, and real-time geospatial dashboards engineered from schema to interface.',
    projects: [
      {
        eyebrow: 'ORDER-TO-AUDIT ERP · LIVE',
        title: 'SnackFlow',
        subtitle: 'End-to-end Manufacturing ERP for Regional Snack Producers',
        description:
          'Unifies offline mobile field sales, two-layer BOM batch production, immutable double-entry StockLedger inventory, Weighted Average Costing (Decimal 14,4 & integer-paisa math), Indian GST PDF invoicing, and statutory GSTR-1/3B & Tally XML audit reporting.',
        highlights: [
          'ACID Prisma $transaction engine across 24 passing Vitest E2E/unit suites',
          'Offline localStorage order capture with UUID idempotency & Tamil/English floor UI',
          'Owner Executive Dashboard with interactive Two-Loop Factory Flow visualizer',
        ],
        tags: ['React', 'TypeScript', 'TailwindCSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Vitest'],
        image: '/snackflow-cover.jpg',
        github: 'https://github.com/thenameisyashwanth-sudo/snackflow-order-to-audit',
        live: 'https://snackflow-order-to-audit.vercel.app/',
      },
      {
        eyebrow: 'TOP 5 TECHNATHON AAYAM · FINALIST AI4DEV ’26',
        title: 'UrbanShield',
        subtitle: 'Smart City Safety & Traffic Intelligence Platform',
        description:
          'Full-stack smart-city command platform unifying live traffic telemetry, emergency corridor routing, and citizen safety with real-time WebSocket feeds, Silent SOS, and Safe Travel escalation workflows.',
        highlights: [
          'Top 5 at Technothon Aayam 2026 (NIT Agartala) & Finalist at AI4Dev ’26 (PSG Tech)',
          'Live Leaflet & OpenStreetMap geospatial heatmaps with FastAPI + SQLAlchemy backend',
        ],
        tags: ['React', 'FastAPI', 'WebSockets', 'Firebase', 'SQLAlchemy', 'Leaflet', 'OpenStreetMap'],
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
        github: 'https://github.com/thenameisyashwanth-sudo/portfolio_yash.git',
        live: 'https://urbansheild.vercel.app',
      },
      {
        eyebrow: 'FINTECH WEB APP · LIVE',
        title: 'FareSplit',
        subtitle: 'AI-Powered Group Expense Splitting Platform',
        description:
          'Full-stack group expense tracker for shared trips featuring Google Auth, real-time balances, greedy debt-minimization settlements, UPI-style flows, and extensible AI workflows for OCR receipt scanning and voice input.',
        highlights: [
          'Real-time balance reconciliation with Recharts analytics & Framer Motion UI',
          'Optimized debt settlement graph minimizing total peer-to-peer transactions',
        ],
        tags: ['React', 'Vite', 'TailwindCSS', 'Firebase', 'Node.js', 'Express', 'Framer Motion', 'Recharts'],
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
        github: 'https://github.com/thenameisyashwanth-sudo/faresplit',
        live: 'https://faresplit-rose.vercel.app',
      },
      {
        eyebrow: 'FRONTEND & API DISCOVERY · LIVE',
        title: 'MovieHunt',
        subtitle: 'Responsive Movie Discovery Web App',
        description:
          'Clean, responsive React discovery interface integrating external cinema REST APIs for instant browsing, filtering, and title exploration.',
        highlights: [
          'Reusable responsive component architecture with dynamic TMDB API search',
        ],
        tags: ['React', 'APIs', 'Responsive UI'],
        image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop',
        github: 'https://github.com/thenameisyashwanth-sudo',
        live: 'https://moviehunt-theta.vercel.app/',
      },
    ],
  },
  {
    id: 'ai-vision',
    slug: '/ai-vision',
    navLabel: 'AI & Vision',
    plate: 'AI & Vision Engineer',
    title: 'Machine Learning & Vision',
    tagline: 'BIOMETRICS · PYTORCH · RESEARCH',
    color: '#4a3540',
    colorDark: '#3f2d37',
    deliverables: [
      'Multi-stream fusion networks',
      'Cross-session biometric recognition',
      'Gabor & Haar Wavelet descriptors',
      'LLM benchmark & factuality evals',
      'NIT Warangal research pipelines',
    ],
    introTitle: 'Machine Learning & Vision',
    introSummary:
      'Deep learning research, hybrid inductive-bias architectures, and multi-model evaluation frameworks built with PyTorch and OpenCV.',
    projects: [
      {
        eyebrow: 'NIT WARANGAL RESEARCH INTERNSHIP',
        title: 'VeinFusionNet',
        subtitle: 'Multi-Feature Fusion Framework for Dorsal Hand Vein Biometrics',
        description:
          'Engineered under Prof. Manish Kumar Bajpai at NIT Warangal for robust cross-session biometric identification across 113 identity classes. Combines VeinCNN6 with frozen 8-orientation Gabor filter banks and discrete Haar Wavelet edge descriptors.',
        highlights: [
          'Achieved 66.72% ± 0.57% cross-session accuracy (+9.54 pp over CNN baseline) & 71.40% peak',
          'Designed a 5-epoch rolling smoothed validation loss filter resolving checkpoint-freeze drift',
          'Verified structural invariance via the Fourier Shift Theorem up to 200 epochs',
        ],
        tags: ['PyTorch', 'Computer Vision', 'Deep Learning', 'Biometrics', 'OpenCV', 'Gabor Filters', 'Haar Wavelets'],
        image: '/SUPERVISOR_IMAGE.png',
        imageAspect: 'aspect-[709/677] max-w-[26rem] mx-auto',
        imageClass: 'object-cover object-top',
        internalRoute: '/work/vein-fusion-net',
        downloadType: 'report',
      },
      {
        eyebrow: 'TOP 25 / 1,233 TEAMS · PSG TECH FINALE',
        title: 'Multi-LLM Evaluation Framework',
        subtitle: 'Cross-Model Reasoning, Factuality & Hallucination Benchmark',
        description:
          'Evaluates multiple LLMs side by side across reasoning accuracy, factual grounding, and hallucination rate inside a unified React dashboard with cross-model contradiction detection and confidence scoring.',
        highlights: [
          'Top 25 National Finalist out of 1,233 teams at PSG College of Technology, Coimbatore',
          'Automated contradiction detection & confidence calibration across multi-provider responses',
        ],
        tags: ['Python', 'LLM APIs', 'React', 'NLP', 'Benchmark Evaluation'],
      },
    ],
  },
  {
    id: 'quantum-ml',
    slug: '/quantum-ml',
    navLabel: 'Quantum ML',
    plate: 'Quantum ML Engineer',
    title: 'Quantum Machine Learning',
    tagline: 'QCQ-CNN · PENNYLANE · NISQ',
    color: '#7a8670',
    colorDark: '#66705d',
    deliverables: [
      'Vectorized PyTorch 4-qubit filter',
      'Correlated Pauli-Z VQC readouts',
      'Depolarizing NISQ noise modeling',
      'Leakage-free MRI data auditing',
      'Streamlit & PySide6 diagnostics',
    ],
    introTitle: 'Quantum Machine Learning',
    introSummary:
      'Differentiable hybrid quantum-classical neural networks, custom PyTorch statevector simulators, and hardware-resilient medical diagnostics.',
    projects: [
      {
        eyebrow: 'HYBRID QUANTUM-CLASSICAL CNN · LIVE',
        title: 'QuForge',
        subtitle: 'Hybrid Quantum-Classical Brain MRI Classifier (QCQ-CNN)',
        description:
          'End-to-end differentiable QCQ-CNN for binary Brain Tumor MRI diagnosis (Malignant Glioma vs. Benign Meningioma/Pituitary) built with a custom vectorized pure-PyTorch 4-qubit statevector simulator verified against PennyLane (atol < 1e-5).',
        highlights: [
          'Leakage-free 5,400-scan Kaggle MRI pipeline audited with MD5 & perceptual hashing (110 leaks & 68 duplicates purged)',
          'Correlated multi-observable Pauli-Z VQC readout [⟨Z0⟩, ⟨Z1⟩, ⟨Z0Z1⟩] reaching 87.25% 5-seed accuracy & 88.90% ROC-AUC',
          'NISQ depolarizing gate noise (γ ∈ [0, 0.05]) & finite-shot simulation limiting drop to 2.65% vs 10.26% frozen baseline',
          'Deployed live Streamlit diagnostic workbench + PySide6 desktop research studio backed by 24 Pytest cases',
        ],
        tags: ['PyTorch', 'PennyLane', 'Python', 'Streamlit', 'PySide6', 'Scikit-Learn', 'Pytest'],
        image: '/quforge-cover.jpg',
        github: 'https://github.com/thenameisyashwanth-sudo/My-QuForge',
        live: 'https://quforge-mri.streamlit.app/',
      },
    ],
  },
  {
    id: 'systems-cloud',
    slug: '/systems-cloud',
    navLabel: 'Systems & CS',
    plate: 'Systems & Core CS',
    title: 'Systems & Core CS',
    tagline: 'ACID LEDGERS · DOCKER · COURSEWORK',
    color: '#a4552c',
    colorDark: '#8c4826',
    deliverables: [
      'ACID PostgreSQL & Prisma schemas',
      'FastAPI & Express microservices',
      'Docker Compose orchestration',
      'Automated Vitest & Pytest suites',
      'Core CS foundations & architecture',
    ],
    introTitle: 'Systems & Core CS',
    introSummary:
      'Transactional database engineering, deterministic state machines, containerized stacks, and core computer science coursework from IIIT Kottayam.',
    projects: [
      {
        eyebrow: 'BACKEND & TRANSACTIONAL ARCHITECTURE',
        title: 'Double-Entry Ledger & GST Compliance Engine',
        subtitle: 'SnackFlow Financial & Inventory Core',
        description:
          'Architected around PostgreSQL + Prisma $transaction isolation with integer-paisa BigInt arithmetic and Decimal(14,4) Weighted Average Costing—eliminating floating-point drift across BOM production runs, scrap absorption, and FY-reset GST invoices.',
        highlights: [
          'Deterministic SHA-256 NIC e-Invoice IRN JSON, Tally Prime XML, Excel, CSV, and PDFKit exports',
          'Role-based access guards across 6 personas with automated 24-test E2E factory benchmark',
        ],
        tags: ['PostgreSQL', 'Prisma', 'Node.js', 'TypeScript', 'Docker', 'BigInt Math', 'Vitest'],
        github: 'https://github.com/thenameisyashwanth-sudo/snackflow-order-to-audit',
      },
      {
        eyebrow: 'IIIT KOTTAYAM · B.TECH CSE',
        title: 'Core Computer Science Foundations',
        subtitle: 'Systems, Theory & Software Engineering Coursework',
        description:
          'Grounded in core CS fundamentals applied directly across compilers, statevector simulators, real-time WebSocket servers, and relational storage engines.',
        highlights: [
          'Systems & Architecture: Operating Systems, Computer Networks, Compiler Design, Computer Architecture, DBMS',
          'Algorithms & Computation: Data Structures & Algorithms, OOP, Software Engineering, Theory of Computation, Quantum Computing',
        ],
        tags: ['DSA', 'OOP', 'DBMS', 'Computer Networks', 'Compiler Design', 'OS', 'Quantum Computing'],
      },
    ],
  },
  {
    id: 'research-lab',
    slug: '/research-lab',
    navLabel: 'Research & Credentials',
    plate: 'Credentials',
    title: 'Research & Credentials',
    tagline: 'NIT WARANGAL · PUBLICATIONS · LEADERSHIP',
    color: '#463f3a',
    colorDark: '#2e2926',
    secret: true,
    deliverables: [
      'NIT Warangal Research Report PDF',
      'Official Internship Certificate',
      'Downloadable Technical Resume',
      'Campus Leadership & Clubs',
      'Full VeinFusionNet Case Study',
    ],
    introTitle: 'Research & Credentials',
    introSummary:
      'Academic research outputs, verified internship credentials, leadership roles at IIIT Kottayam, and downloadable documents.',
    projects: [
      {
        eyebrow: 'VERIFIED RESEARCH ARTIFACTS',
        title: 'NIT Warangal Research Dossier',
        subtitle: 'VeinFusionNet Report & Internship Certificate',
        description:
          'Full technical report, architectural ablation figures, and official Summer Research Internship completion certificate under Prof. Manish Kumar Bajpai at NIT Warangal (May – Jul 2026).',
        highlights: [
          'Interactive case study available at /work/vein-fusion-net',
          'Downloadable PDFs for Research Report, Certificate, and Resume',
        ],
        tags: ['Research Report', 'NIT Warangal', 'Biometrics', 'Certificate'],
        internalRoute: '/work/vein-fusion-net',
        downloadType: 'certificate',
      },
      {
        eyebrow: 'ACCOMPLISHMENTS & CAMPUS LEADERSHIP',
        title: 'IIIT Kottayam Leadership',
        subtitle: 'Representation, Tech Workshops & Media',
        description:
          'Active contributor across student governance, Google Developer Groups technical mentorship, and campus media production.',
        highlights: [
          'Student Representative, IIIT Kottayam (2024–Present) — Faculty-student coordination & campus initiatives',
          'Trendles – Social Media Lead (2026–Present) — Content strategy & outreach growth',
          'GDG IIIT Kottayam – Tech Team Member (Aug–Dec 2025) & Chitrachaya Videography Sub-Lead (2024–Present)',
        ],
        tags: ['Student Representative', 'GDG IIITK', 'Trendles Lead', 'Chitrachaya'],
        downloadType: 'resume',
      },
    ],
  },
]

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'now',
    year: '2026',
    when: 'NOW · 2026',
    title: 'Full-Stack, AI & Quantum ML Builder',
    org: 'IIIT Kottayam · Shipping QuForge & SnackFlow',
    isNow: true,
    ambient: 'radial-gradient(circle, rgba(127, 176, 105, 0.22), transparent 70%)',
    bullets: [
      'Built QuForge, a differentiable Hybrid Quantum-Classical CNN (QCQ-CNN) for Brain MRI classification achieving 88.90% ROC-AUC with vectorized PyTorch qubits and NISQ noise resilience.',
      'Engineered SnackFlow, an Order-to-Audit manufacturing ERP unifying offline mobile sales, two-layer BOM production, double-entry StockLedger, and Indian GST compliance.',
    ],
  },
  {
    id: 'nit',
    year: '2026',
    when: 'MAY – JUL 2026',
    title: 'Summer Research Intern',
    org: 'National Institute of Technology (NIT) Warangal · Under Prof. Manish Kumar Bajpai',
    ambient: 'radial-gradient(circle, rgba(164, 85, 44, 0.2), transparent 70%)',
    bullets: [
      'Engineered VeinFusionNet in PyTorch combining a 6-layer CNN with frozen 8-orientation Gabor filters and Haar Wavelets across 113 dorsal hand vein classes (+9.54 pp gain, 71.40% peak).',
      'Designed a 5-epoch rolling smoothed validation loss filter resolving checkpoint-freeze drift and verified invariance via the Fourier Shift Theorem.',
    ],
  },
  {
    id: 'vaultofcodes',
    year: '2025',
    when: 'AUG – NOV 2025',
    title: 'Frontend Developer Intern',
    org: 'VaultOfCodes · Remote',
    ambient: 'radial-gradient(circle, rgba(74, 53, 64, 0.22), transparent 70%)',
    bullets: [
      'Engineered MovieHunt with SSR, dynamic routing, and TMDB REST API integration using React and Next.js.',
      'Built a reusable responsive component library and optimized load performance with code splitting and lazy loading.',
    ],
  },
  {
    id: 'nsdc',
    year: '2025',
    when: 'JUN – JUL 2025',
    title: 'Web Developer Intern',
    org: 'National Skill Development Corporation (NSDC) / Jeyram Educational Trust · Tiruchirappali',
    ambient: 'radial-gradient(circle, rgba(34, 48, 74, 0.24), transparent 70%)',
    bullets: [
      'Shipped responsive web applications for a government-funded digital education platform by refactoring legacy static pages into modular React components.',
      'Integrated external APIs and delivered mobile-first interfaces across agile sprint cycles.',
    ],
  },
  {
    id: 'iiitk',
    year: '2024',
    when: '2024 — MAY 2028',
    title: 'B.Tech, Computer Science & Engineering',
    org: 'Indian Institute of Information Technology (IIIT), Kottayam',
    ambient: 'radial-gradient(circle, rgba(122, 134, 112, 0.22), transparent 70%)',
    bullets: [
      'Coursework in Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Compiler Design, Computer Architecture, Quantum Computing, ML & Deep Learning.',
      'Student Representative (2024–Present), Trendles Social Media Lead (2026–Present), GDG Tech Team Member, and Top 5 at Technothon Aayam 2026 (NIT Agartala).',
    ],
  },
]

export const CONTACT_META = {
  email: 'yashwanth.s10a@gmail.com',
  phoneDisplay: '+91 63695 35372',
  phoneHref: 'tel:+916369535372',
  whatsappUrl: 'https://wa.me/916369535372',
  githubUrl: 'https://github.com/thenameisyashwanth-sudo',
  linkedinUrl: 'https://www.linkedin.com/in/yashwanth-s-iiitk',
  instagramUrl: 'https://www.instagram.com/thenameisyashwanthh',
  location: 'Tamil Nadu, India',
}
