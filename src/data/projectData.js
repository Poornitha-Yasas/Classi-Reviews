export const NAV_CHAPTERS = [
  { act: '01', label: 'Scope', href: '#scope' },
  { act: '02', label: 'Modules', href: '#modules' },
  { act: '03', label: 'Pipeline', href: '#methodology' },
  { act: '04', label: 'Stack', href: '#tech' },
  { act: '05', label: 'Timeline', href: '#milestones' },
  { act: '06', label: 'Vault', href: '#downloads' },
  { act: '07', label: 'Credits', href: '#team' },
];

export const REEL_ITEMS = [
  'MISTAKE IDENTIFICATION',
  'CHARACTER IDENTIFICATION',
  'FEEDBACK ANALYSIS',
  'FILM CATEGORIZATION',
  'SRI LANKAN CINEMA AI',
  'HISTORICAL ACCURACY',
];

export const SCOPE_STATS = [
  { value: 4, suffix: '', label: 'AI Research Modules', code: 'MOD-04' },
  { value: 8, suffix: '', label: '2024 Milestones', code: 'CHK-08' },
  { value: 9, suffix: '', label: 'Core Technologies', code: 'STK-09' },
  { value: 6, suffix: '', label: 'SLIIT Researchers', code: 'CRD-06' },
];

export const RESEARCH_GAPS = [
  {
    code: 'GAP 01',
    title: 'Manual Continuity & Anachronism Review',
    description:
      'Post-production verification in Sri Lankan cinema relies heavily on manual screening, making it easy to overlook anachronisms such as modern vehicles or props in historical films. No automated computer-vision QA solution exists for local productions.',
    metric: 'ZERO LOCAL CV TOOLS',
  },
  {
    code: 'GAP 02',
    title: 'Missing Local Character & Genre Datasets',
    description:
      'Global film analytics systems are not calibrated for Sri Lankan cast, nuanced societal shifts, gender representation, or emerging local genres like horror subgenres and documentaries.',
    metric: 'UNDERREPRESENTED GENRES',
  },
  {
    code: 'GAP 03',
    title: 'Fragmented Audience Feedback Signals',
    description:
      'Public film reception is increasingly driven by social media discourse and influencer critiques beyond ticket revenue, yet Sri Lankan filmmakers lack a unified NLP engine to transform reviews into marketing decisions.',
    metric: 'BEYOND BOX OFFICE',
  },
];

export const RESEARCH_MODULES = [
  {
    id: 'mistake',
    scene: 'SCENE 01',
    shortTitle: 'Mistake Identification',
    title: 'Anachronism & Mistake Identification',
    domain: 'Computer Vision • CNN',
    summary:
      'Scans historical Sri Lankan film frames using OpenCV and TensorFlow neural networks to detect out-of-period objects—such as modern vehicles—preserving historical immersion before final cut.',
    deliverable: 'Timestamped Frame Anomaly Flags',
    stack: ['Python', 'OpenCV', 'TensorFlow', 'CNN'],
    visualType: 'anachronism',
    telemetry: [
      { label: 'Target Class', value: 'Modern Vehicle in 1815 Scene' },
      { label: 'Frame Index', value: '#61,044 @ 24fps' },
      { label: 'Confidence', value: '98.4% Alert' },
    ],
  },
  {
    id: 'character',
    scene: 'SCENE 02',
    shortTitle: 'Character Identification',
    title: 'Character Identification & Representation',
    domain: 'Deep Recognition • Tracking',
    summary:
      'Identifies and tracks characters across film sequences to map cast presence and reveal how Sri Lankan filmmakers portray evolving societal changes, gender dynamics, and cultural identity.',
    deliverable: 'Cast Screen-Time & Identity Profiles',
    stack: ['TensorFlow', 'OpenCV', 'Deep Learning', 'React'],
    visualType: 'character',
    telemetry: [
      { label: 'Lead Protagonist', value: '38.2% Screen Share' },
      { label: 'Supporting Cast', value: '29.6% Screen Share' },
      { label: 'Scene Arcs Tracked', value: '42 Sequences' },
    ],
  },
  {
    id: 'feedback',
    scene: 'SCENE 03',
    shortTitle: 'Feedback Analysis',
    title: 'Audience Feedback & Sentiment Analysis',
    domain: 'Natural Language Processing',
    summary:
      'Harvests and scores audience engagement across social media platforms and influencer reviews, delivering structured reception intelligence that goes far deeper than raw box-office figures.',
    deliverable: 'Sentiment Polarity & Audience Pulse',
    stack: ['Python', 'NLP', 'MongoDB', 'Sentiment Engine'],
    visualType: 'sentiment',
    telemetry: [
      { label: 'Positive Reception', value: '76% Favorable' },
      { label: 'Neutral Discussion', value: '15% Analytical' },
      { label: 'Critical Notes', value: '9% Pacing / Edit' },
    ],
  },
  {
    id: 'categorization',
    scene: 'SCENE 04',
    shortTitle: 'Film Categorization',
    title: 'Data-Driven Film Categorization',
    domain: 'Machine Learning Classification',
    summary:
      'Moves Sri Lankan cinema beyond manual labeling by using machine learning to classify mainstream and emerging genres—including horror, zombies, and documentaries—to predict audience preferences and optimize marketing.',
    deliverable: 'Multi-Genre Predictions & Marketing Fit',
    stack: ['Python', 'TensorFlow', 'Google Colab', 'Firebase'],
    visualType: 'genre',
    telemetry: [
      { label: 'Historical Drama', value: '91% Match' },
      { label: 'Documentary', value: '78% Rising Demand' },
      { label: 'Horror / Subgenre', value: '84% Underserved Niche' },
    ],
  },
];

export const PIPELINE_STAGES = [
  {
    step: '01',
    phase: 'INGESTION',
    title: 'React Studio Portal',
    description:
      'Filmmakers, editors, and film analysts submit historical video clips, script metadata, and social review streams through a unified React web workspace.',
    tags: ['React UI', 'Clip Upload', 'Review Import'],
  },
  {
    step: '02',
    phase: 'STORAGE & API',
    title: 'Python, Firebase & MongoDB',
    description:
      'The Python backend orchestrates preprocessing while Firebase secures uploaded footage assets and MongoDB persists structured film metadata, review corpora, and QA records.',
    tags: ['Python API', 'Firebase Storage', 'MongoDB'],
  },
  {
    step: '03',
    phase: 'INFERENCE',
    title: 'TensorFlow, OpenCV & NLP',
    description:
      'Models trained on Google Colab process video frames for anachronisms and character tracking in parallel with NLP sentiment analyzers and ML genre classifiers.',
    tags: ['TensorFlow', 'OpenCV', 'Google Colab'],
  },
  {
    step: '04',
    phase: 'DELIVERY',
    title: 'Actionable Cinema Reports',
    description:
      'Timestamped visual mistake alerts, character timelines, audience sentiment charts, and targeted genre recommendations return straight to the production dashboard.',
    tags: ['QA Flags', 'Sentiment Curves', 'Marketing Fit'],
  },
];

export const TECHNOLOGIES = [
  { name: 'Python', tag: 'ML Backend', icon: '/images/tech/python.svg' },
  { name: 'TensorFlow', tag: 'Neural Nets', icon: '/images/tech/tensorflow.svg' },
  { name: 'OpenCV', tag: 'Computer Vision', icon: '/images/tech/opencv.svg' },
  { name: 'Google Colab', tag: 'GPU Training', icon: '/images/tech/colab.svg' },
  { name: 'React', tag: 'Web Frontend', icon: '/images/tech/react.svg' },
  { name: 'MongoDB', tag: 'NoSQL Store', icon: '/images/tech/mongodb.svg' },
  { name: 'Firebase', tag: 'Cloud Storage', icon: '/images/tech/firebase.svg' },
  { name: 'VS Code', tag: 'Web IDE', icon: '/images/tech/vscode.svg' },
  { name: 'PyCharm', tag: 'Python IDE', icon: '/images/tech/pycharm.svg' },
];

export const MILESTONES = [
  {
    date: 'FEB 2024',
    title: 'Project Proposal',
    tag: 'Phase 01',
    description:
      'Presented the ClassiReview vision, problem definition, and four-pillar AI architecture to faculty panels for formal research approval.',
  },
  {
    date: 'MAY 2024',
    title: 'Progress Presentation I',
    tag: '50% Status',
    description:
      'Evaluated 50% completion across data collection, computer-vision prototypes, and NLP preprocessing pipelines to close early design gaps.',
  },
  {
    date: 'JUN 2024',
    title: 'Research Paper',
    tag: 'Academic Paper',
    description:
      'Authored formal research paper detailing ClassiReview’s contributions to Sri Lankan cinema analytics, methodology, and empirical findings.',
  },
  {
    date: 'SEP 2024',
    title: 'Progress Presentation II',
    tag: '90% Status',
    description:
      'Demonstrated 90% integrated system performance alongside the full research poster presenting all four AI components together.',
  },
  {
    date: 'OCT 2024',
    title: 'Website Assessment',
    tag: 'Public Showcase',
    description:
      'Launched the official research project website presenting scope, architecture, deliverables, and team credits.',
  },
  {
    date: 'NOV 2024',
    title: 'Logbook',
    tag: 'Validation',
    description:
      'Validated year-long research execution through the official project Logbook and Status Documents I & II.',
  },
  {
    date: 'NOV 2024',
    title: 'Final Report',
    tag: 'Thesis',
    description:
      'Submitted comprehensive individual and group final reports evaluating full end-to-end model accuracy and system impact.',
  },
  {
    date: 'NOV 2024',
    title: 'Final Presentation & Viva',
    tag: 'Defense',
    description:
      'Completed final system presentation and individual viva defense assessing each researcher’s contribution.',
  },
];

export const VAULT_ITEMS = [
  {
    code: 'DOC-01',
    title: 'Project Proposal',
    category: 'Documents',
    format: 'PDF',
    scope: 'Individual',
    date: 'February 2024',
    url: 'https://drive.google.com/drive/folders/1Dvi4RFOqgJ9t-zqiX_4PzAYDHvuqfgm_?usp=drive_link',
  },
  {
    code: 'DOC-02',
    title: 'Status Documents I',
    category: 'Documents',
    format: 'PDF',
    scope: 'Individual',
    date: 'May 2024',
    url: 'https://drive.google.com/drive/folders/1-TqgCvRI7T9RWWDLyt9CZSXemfoNJw3O?usp=drive_link',
  },
  {
    code: 'DOC-03',
    title: 'Status Documents II',
    category: 'Documents',
    format: 'PDF',
    scope: 'Individual',
    date: 'September 2024',
    url: 'https://drive.google.com/drive/folders/1cEtdmLNgG1huPpahTzkp0p9cTO4UrUIz?usp=drive_link',
  },
  {
    code: 'DOC-04',
    title: 'Research Paper',
    category: 'Documents',
    format: 'PDF',
    scope: 'Group',
    date: 'June 2024',
    url: 'https://drive.google.com/file/d/1iay1a65X-jzE0gQtkCxNDtR7U9sPQGpo/view?usp=drive_link',
  },
  {
    code: 'DOC-05',
    title: 'Final Report',
    category: 'Documents',
    format: 'PDF',
    scope: 'Individual',
    date: 'November 2024',
    url: 'https://drive.google.com/drive/folders/1p0B2uVBmQp5P0NNgcQn4qOi7s2AuQIpt?usp=drive_link',
  },
  {
    code: 'DOC-06',
    title: 'Research Poster',
    category: 'Documents',
    format: 'POSTER',
    scope: 'Group',
    date: 'Project Overview',
    url: 'https://drive.google.com/file/d/1AWB1VVW2bKxlolKpfoYF8mCP5uGjm-MR/view?usp=drive_link',
  },
  {
    code: 'PPT-01',
    title: 'Project Proposal Presentation',
    category: 'Presentations',
    format: 'SLIDES',
    scope: 'Group',
    date: '2024/02/29',
    url: 'https://docs.google.com/presentation/d/1gYMQMztmeKEKhFGIjmlHTDQfwsThENAh/edit?usp=drive_link&ouid=105297012186990701535&rtpof=true&sd=true',
  },
  {
    code: 'PPT-02',
    title: 'Progress Presentation I',
    category: 'Presentations',
    format: 'SLIDES',
    scope: 'Group',
    date: '2024/08/26',
    url: 'https://docs.google.com/presentation/d/1FRS-bSri7eQkl8dXaI0OLTg3-obkoGOx/edit?usp=drive_link&ouid=105297012186990701535&rtpof=true&sd=true',
  },
  {
    code: 'PPT-03',
    title: 'Progress Presentation II',
    category: 'Presentations',
    format: 'SLIDES',
    scope: 'Group',
    date: 'September 2024',
    url: 'https://docs.google.com/presentation/d/1S7m3q_oq1gSP2xm2wiyoJ3-gBXVFcb3K/edit?usp=sharing&ouid=110826119005364270755&rtpof=true&sd=true',
  },
  {
    code: 'PPT-04',
    title: 'Final Presentation',
    category: 'Presentations',
    format: 'SLIDES',
    scope: 'Group',
    date: 'November 2024',
    url: 'https://drive.google.com/drive/folders/1o2p_otWVavjPy2StceanXwBFqd_w7Yo2?usp=sharing',
  },
];

export const SUPERVISORS = [
  {
    name: 'Ms. Shashika Lokuliyana',
    role: 'Supervisor',
    institution: 'Sri Lanka Institute of Information Technology',
    department: 'Computer Systems Engineering',
    image: '/images/dp/supervisor.svg',
    linkedin: 'https://www.linkedin.com/in/shashika-lokuliyana-6705002b',
    email: 'shashika.l@sliit.lk',
  },
  {
    name: 'Ms. Pipuni Wijesiri',
    role: 'Co-Supervisor',
    institution: 'Sri Lanka Institute of Information Technology',
    department: 'Computer Systems Engineering',
    image: '/images/dp/cosupervisor.svg',
    linkedin: 'https://www.linkedin.com/in/pipuni-wijesiri-9a7943144',
    email: 'pipuni.w@sliit.lk',
  },
];

export const RESEARCH_TEAM = [
  {
    name: 'Wickramasinghe W.A.I.A',
    role: 'Group Leader',
    degree: 'Undergraduate',
    institution: 'Sri Lanka Institute of Information Technology',
    department: 'Information Technology',
    image: '/images/dp/leader.svg',
    linkedin: 'https://www.linkedin.com/in/abisheka-wickramasinghe-55170a23a',
    email: 'abishekawicki@gmail.com',
  },
  {
    name: 'Rangana R.A.P.Y',
    role: 'Researcher',
    degree: 'Undergraduate',
    institution: 'Sri Lanka Institute of Information Technology',
    department: 'Information Technology',
    image: '/images/dp/researcher-1.svg',
    linkedin: 'https://www.linkedin.com/in/poornitha-yasas',
    email: 'poornithayasasx0@gmail.com',
  },
  {
    name: 'Dilshan P.G.A',
    role: 'Researcher',
    degree: 'Undergraduate',
    institution: 'Sri Lanka Institute of Information Technology',
    department: 'Information Technology',
    image: '/images/dp/researcher-2.svg',
    linkedin: 'https://www.linkedin.com/in/anushka-dilshan-43b59a218',
    email: 'anushkadilshan1010@gmail.com',
  },
  {
    name: 'Rajapakse V.O.V',
    role: 'Researcher',
    degree: 'Undergraduate',
    institution: 'Sri Lanka Institute of Information Technology',
    department: 'Information Technology',
    image: '/images/dp/researcher-3.svg',
    linkedin: 'https://www.linkedin.com/in/vathila-rajapakse',
    email: 'rvathila@gmail.com',
  },
];
