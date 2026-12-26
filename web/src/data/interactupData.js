export const OFFICIAL_LINKS = {
  website: 'https://interactup.in/',
  whatsappDirect: 'https://wa.me/918383848516',
  whatsappCommunity: 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t',
  whatsappEvents: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  formJoin: 'https://forms.gle/HPDf9FKAobU9k91t7',
  formCollab: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
};

export const IMPACT_METRICS = [
  { value: '6,000+', label: 'Members across India and globally' },
  { value: '45+', label: 'Active campus chapters and cities' },
  { value: '13', label: 'Specialized youth ecosystems' },
  { value: '6', label: 'Pan-India live project tracks' },
];

export const REACH_CITIES = [
  'New Delhi',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Kolkata',
  'Hyderabad',
  'Chennai',
  'Jaipur',
  'Ahmedabad',
  'Chandigarh',
  'Lucknow',
  'Tier-2 and Tier-3 Hubs',
  'International Monthly Meets',
];

export const AUDIENCE_PATHS = [
  {
    id: 'students',
    label: 'Students',
    shortLabel: 'Students',
    headline: 'Build voice, proof of work, and real friendships outside textbooks.',
    summary:
      'Open to engineering, medical, law, management, commerce, arts, and science students across every year. Start free in weekly speaking circles and grow into national challenges.',
    ctaLabel: 'Join as student',
    ctaPreset: 'student',
    highlights: [
      'Weekly certified fluency batches and live impromptu debates',
      'CV diagnostics, mock interviews, and AI tool resource briefings',
      'Internships, freelancing pathways, and Pan-India live project cohorts',
      'Peer-led Connect Circles designed to counter campus isolation',
    ],
    metrics: [
      { value: 'Free', label: 'Core speaking access' },
      { value: 'Weekly', label: 'Live debate batches' },
    ],
    featuredProgram: '30-Second Speaker Booth',
    featuredHref: '#speaker-booth',
    image: '/images/summit-stage.jpg',
    imageAlt: 'Young Indian woman speaking at a modern leadership auditorium summit',
  },
  {
    id: 'colleges',
    label: 'Colleges',
    shortLabel: 'Colleges',
    headline: 'Launch an official chapter built for Deans, IQAC, and Placement Cells.',
    summary:
      'Bring structured campus competitions, multi-day New Delhi immersion cohorts, applied student R&D, and international delegation seats directly to your institution.',
    ctaLabel: 'Request chapter deck',
    ctaPreset: 'college',
    highlights: [
      'Customizable 2 to 7 day New Delhi University Immersion Programs',
      'Research and Development integration for practical student-support systems',
      'Tailored campus live projects and discipline-aligned internships',
      'Selected seats for monthly InteractUp International youth delegations',
    ],
    metrics: [
      { value: '2-7 Days', label: 'Immersion duration' },
      { value: '20+', label: 'Minimum cohort size' },
    ],
    featuredProgram: 'Immersion Estimator',
    featuredHref: '#immersion',
    image: '/images/delhi-immersion.jpg',
    imageAlt: 'University delegates walking across a contemporary New Delhi campus plaza at dusk',
  },
  {
    id: 'companies',
    label: 'Brands',
    shortLabel: 'Companies',
    headline: 'Execute Pan-India audits, youth research, and campus launches with speed.',
    summary:
      'Deploy vetted multidisciplinary student cohorts across 45+ Indian cities for structured field verification, authentic brand awareness, and custom national case leagues.',
    ctaLabel: 'Request brand proposal',
    ctaPreset: 'company',
    highlights: [
      'Mystery audits covering branch experience and compliance checks',
      'Physical fixed asset reconciliation and retail stock verification',
      'Primary field surveys capturing authentic youth consumer insights',
      'Managed corporate competitions and 45+ campus activation drives',
    ],
    metrics: [
      { value: '45+', label: 'Cities and campus nodes' },
      { value: '6', label: 'Active execution tracks' },
    ],
    featuredProgram: 'Live Project Tracks',
    featuredHref: '#live-projects',
    image: '/images/live-projects.jpg',
    imageAlt: 'Multidisciplinary Indian team collaborating in a modern glass atrium',
  },
  {
    id: 'founders',
    label: 'Builders',
    shortLabel: 'Builders',
    headline: 'Test raw ideas internationally and find complementary co-founders.',
    summary:
      'Move past pitch decks into weekly builder check-ins, Blueprint Syndicate prototyping, early-stage startup summits, and cross-border feedback from ambitious peers.',
    ctaLabel: 'Join builder lab',
    ctaPreset: 'founder',
    highlights: [
      'Weekly peer accountability sprints focused on shipping simple MVPs',
      'Co-founder matchmaking across tech, law, design, finance, and medicine',
      'Startup summits, investor ecosystem exposure, and live pitch showcases',
      'International testing ground for validating new product concepts',
    ],
    metrics: [
      { value: '6-7', label: 'Peers per learning pod' },
      { value: 'Monthly', label: 'Global testing meets' },
    ],
    featuredProgram: 'Find Your Circle',
    featuredHref: '#circle-finder',
    image: '/images/startup-launchpad.jpg',
    imageAlt: 'Young Indian founders sketching product models inside a sunlit design studio',
  },
];

export const INITIATIVE_CATEGORIES = [
  { id: 'all', label: 'All ecosystems' },
  { id: 'stage', label: 'Soft skills and stage' },
  { id: 'career', label: 'Hard skills and careers' },
  { id: 'execution', label: 'Execution and startups' },
  { id: 'global', label: 'Wellness and global' },
];

export const INITIATIVES = [
  {
    id: 'core-community',
    name: 'Core Student Community',
    category: 'stage',
    tag: 'Mock interviews and contests',
    summary: 'National speaking leagues, mock interview prep, and peer growth across every academic stream.',
    cadence: 'Weekly live sessions',
    audience: 'Undergraduates and postgraduates',
    outcomes: ['Stage confidence', 'Interview clarity', 'Cross-discipline peer group'],
    span: 'lg:col-span-2',
    featured: true,
    image: '/images/summit-stage.jpg',
    detail:
      'The foundational InteractUp community connects students across engineering, medical, law, management, commerce, and arts. Members participate in progressive speaking rounds, mock interviews, and peer-led showcases designed to replace classroom hesitation with executive clarity.',
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    category: 'execution',
    tag: 'Audits and corporate work',
    summary: 'Multi-city mystery audits, stock verification, fixed asset checks, and primary market research.',
    cadence: 'Rolling Pan-India cohorts',
    audience: 'Vetted student leaders and corporate partners',
    outcomes: ['Field execution proof', 'Compliance reporting', 'Corporate exposure'],
    span: 'lg:col-span-1',
    accent: true,
    detail:
      'Bridging academic theory and corporate accountability, vetted cohorts execute real ground assignments across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs.',
  },
  {
    id: 'fluency-batches',
    name: 'Fluency and Weekend Sessions',
    category: 'stage',
    tag: 'Certified speaking cohorts',
    summary: 'Small-group weekly fluency batches, turncoat debates, and extempore drills to remove stage fear.',
    cadence: 'Mon, Wed, and weekend cohorts',
    audience: 'Beginners to competitive speakers',
    outcomes: ['Lower filler words', 'Structured pacing', 'Certificate of consistency'],
    span: 'lg:col-span-1',
    detail:
      'Intensive cohorts capped tightly for individual diagnostic attention. Participants move from 30-second spontaneous briefs to full turncoat debates and mock press panels.',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    category: 'career',
    tag: 'Valuation, AI, and strategy',
    summary: 'Invite-only pods where peers study hard skills and teach them back in tight 10-minute briefs.',
    cadence: 'Weekly 6-7 person pods',
    audience: 'Analytical students and young professionals',
    outcomes: ['Rapid synthesis', 'AI workflow literacy', 'Financial and policy framing'],
    span: 'lg:col-span-1',
    detail:
      'Every week, small invite-only learning circles tackle complex modern frameworks including financial valuation, AI tool ecosystems, policy, law, and strategy, mastering concepts by teaching peers.',
  },
  {
    id: 'interactup-international',
    name: 'InteractUp International',
    category: 'global',
    tag: 'Global delegates and summits',
    summary: 'Monthly cross-border youth conferences uniting student delegates across time zones.',
    cadence: 'Monthly global meets',
    audience: 'Selected Indian and international delegates',
    outcomes: ['Cross-cultural dialogue', 'Global networks', 'Summit credentials'],
    span: 'lg:col-span-2',
    featured: true,
    image: '/images/delhi-immersion.jpg',
    detail:
      'InteractUp International creates global roundtables, virtual cross-border dialogues, and annual Youth Summit delegations where students exchange perspectives beyond regional boundaries.',
  },
  {
    id: 'professionals',
    name: 'InteractUp Professionals',
    category: 'career',
    tag: 'Networking and referrals',
    summary: 'Cross-industry meetups, domain circles, and a saving and investment learning community.',
    cadence: 'Online and city mixers',
    audience: 'Working professionals across domains',
    outcomes: ['Zero-ego referrals', 'Career transitions', 'Domain intelligence'],
    span: 'lg:col-span-1',
    detail:
      'Dedicated circles spanning engineering, medicine, law, finance, management, and tech, pairing professionals for real mentorship, freelance briefs, and career mobility.',
  },
  {
    id: 'inspire-talk',
    name: 'InspireTalk',
    category: 'stage',
    tag: 'Leaders and founders',
    summary: 'Candid speaker sessions where industry VPs and founders share real execution playbooks.',
    cadence: 'Curated monthly editions',
    audience: 'All community members',
    outcomes: ['Real decision frameworks', 'Direct Q&A', 'Career clarity'],
    span: 'lg:col-span-1',
    detail:
      'No rehearsed motivational clichés. InspireTalk brings operators, founders, and senior executives into candid conversations around trade-offs, mistakes, and execution.',
  },
  {
    id: 'theatre-group',
    name: 'Theatre Group',
    category: 'stage',
    tag: 'Stage acting and expression',
    summary: 'Expressive storytelling, voice projection, and scriptwriting collectives.',
    cadence: 'Bi-weekly practice labs',
    audience: 'Speakers, writers, and performers',
    outcomes: ['Vocal control', 'Narrative timing', 'Natural stage presence'],
    span: 'lg:col-span-1',
    detail:
      'Because memorable leaders do not merely read slides. Theatre Group builds emotional command, physical presence, and spontaneous storytelling.',
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn Personal Branding',
    category: 'career',
    tag: 'Profile and reach growth',
    summary: 'Structured profile reviews, organic writing frameworks, and professional visibility sprints.',
    cadence: 'Weekly critique rooms',
    audience: 'Students, job seekers, and creators',
    outcomes: ['Stronger inbound reach', 'CV alignment', 'Consistent writing habit'],
    span: 'lg:col-span-1',
    detail:
      'Turn competition wins, audits, and weekly learnings into credible public portfolios that attract recruiters, collaborators, and mentors.',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    category: 'execution',
    tag: 'Prototype new ideas',
    summary: 'Collaborative innovation group turning rough concepts into tested business models.',
    cadence: 'Sprint-based cycles',
    audience: 'Product thinkers and designers',
    outcomes: ['Validated assumptions', 'Live user feedback', 'Structured models'],
    span: 'lg:col-span-1',
    detail:
      'Members disassemble real market problems, sketch lean service models, and run structured feedback loops with peers across multiple disciplines.',
  },
  {
    id: 'startup-group',
    name: 'Start-Up Group',
    category: 'execution',
    tag: 'Funding expos and summits',
    summary: 'Founder ecosystem linking early builders with pitch arenas, summits, and venture exposure.',
    cadence: 'Weekly check-ins',
    audience: 'Aspiring and early-stage founders',
    outcomes: ['Co-founder matches', 'Pitch sharpening', 'Ecosystem intros'],
    span: 'lg:col-span-2',
    featured: true,
    image: '/images/startup-launchpad.jpg',
    detail:
      'Focused on real MVP execution instead of hollow networking cards. Builders bring launch blockers to weekend showcases, match with complementary operators, and test concepts internationally.',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    category: 'global',
    tag: 'Friendships and wellbeing',
    summary: 'Warm peer tables where strangers become trusted friends beyond grades or resumes.',
    cadence: 'Weekly check-in tables',
    audience: 'Anyone seeking genuine community',
    outcomes: ['Reduced isolation', 'Trusted support circle', 'Offline city mixers'],
    span: 'lg:col-span-1',
    detail:
      'Created to counter the quiet loneliness of ambitious student life. Connect Circle hosts relaxed online and offline tables focused on honest conversation and lasting friendships.',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    category: 'global',
    tag: 'Schools and civic care',
    summary: 'Grassroots welfare drives supporting local schools, education equity, and civic impact.',
    cadence: 'City-led seasonal drives',
    audience: 'Volunteers and campus chapters',
    outcomes: ['Measurable local impact', 'Team stewardship', 'Empathy in leadership'],
    span: 'lg:col-span-1',
    detail:
      'Real leadership begins outside the screen. Campus chapters organize education support initiatives and neighborhood community drives across Indian cities.',
  },
];

export const LIVE_PROJECT_TRACKS = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    status: 'Completed Pan-India track',
    summary:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed across metro and regional outlets by trained student observers.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
    deliverables: ['Standardized audit scorecards', 'Time-stamped visit evidence', 'Executive variance synthesis'],
  },
  {
    id: 'fixed-asset',
    title: 'Fixed Asset Audit',
    status: 'Completed Pan-India track',
    summary:
      'Physical asset verification, barcode tagging, condition documentation, and location reconciliation supporting finance and operations teams across multi-site footprints.',
    cities: ['Delhi NCR', 'Mumbai', 'Hyderabad', 'Chennai'],
    deliverables: ['Reconciled asset register', 'Exception and damage logs', 'Site-wise signoff sheets'],
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    status: 'Completed Pan-India track',
    summary:
      'Warehouse and retail inventory verification executed in coordinated weekend teams to reconcile physical counts with ERP stock ledgers.',
    cities: ['Delhi NCR', 'Jaipur', 'Ahmedabad', 'Lucknow'],
    deliverables: ['Physical-to-book variance sheet', 'Batch and shelf audit notes', 'Rapid cycle turnaround'],
  },
  {
    id: 'market-research',
    title: 'Market and Youth Research',
    status: 'Open Pan-India track',
    summary:
      'Structured primary field surveys, retail checks, and qualitative focus groups surfacing how Indian students and young households adopt new products.',
    cities: ['45+ Campus Cities', 'Metro + Regional Cohorts'],
    deliverables: ['Verified primary survey sets', 'Segment pattern summaries', 'Campus sentiment briefs'],
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation',
    status: 'Open Pan-India track',
    summary:
      'End-to-end outreach, product adoption sprints, and peer-trusted brand awareness campaigns executed across 45+ official campus chapters.',
    cities: ['45+ Official Chapters', 'Multi-Stream Campuses'],
    deliverables: ['On-campus launch logistics', 'Verified participation logs', 'Content and recap assets'],
  },
  {
    id: 'corporate-leagues',
    title: 'Corporate Case Leagues',
    status: 'Open Pan-India track',
    summary:
      'Custom national competitions, hackathons, and managed hiring-pipeline challenges linking employer brands directly with high-intent student builders.',
    cities: ['Pan-India Virtual', 'Flagship Delhi Finales'],
    deliverables: ['Challenge rubric design', 'National promotion and screening', 'Top-talent shortlist dossier'],
  },
];

export const IMMERSION_DAYS = [
  {
    day: 'Day 1',
    title: 'Arrival, Orientation, and Leadership Lab',
    items: [
      'Welcome briefing and InteractUp Credits behavioural baseline',
      'External trainer workshop on executive presence and composure',
      'AdMack sprint: turn an unexpected brief into a persuasive campaign',
    ],
  },
  {
    day: 'Day 2',
    title: 'The Real Delhi Market Challenge',
    items: [
      'Teams receive seed capital and multiply value in a live market zone',
      'Pricing, customer discovery, margin maths, and live stakeholder negotiation',
      'Evening live music jam, open-stage showcase, and awards finale',
    ],
  },
  {
    day: 'Day 3',
    title: 'Strategic Mind Games and Debrief',
    items: [
      'Applied case simulations across strategy, ethics, and resource trade-offs',
      'Facilitated 360-degree behavioural debrief with mentors',
      'Faculty qualitative cohort report handoff and standard check-out',
    ],
  },
  {
    day: 'Days 4-7',
    title: 'Extendable Industry and Heritage Circuit',
    items: [
      'Curated corporate and startup studio visits tailored to department',
      'New Delhi governance, heritage, and commercial landmark immersion',
      'Eligibility pathway to December International Youth Summit delegates',
    ],
  },
];

export const SPEAKER_TOPICS = [
  'Why silence beats filler words in the first five seconds of any pitch.',
  'Convince a skeptical Dean to fund a student-led innovation lab in 2027.',
  'What one skill should universities replace with live fieldwork tomorrow?',
  'Your startup has zero marketing budget. How do you reach 1,000 students in 7 days?',
  'Is networking about knowing more people, or remembering who matters?',
  'Defend the last mistake that taught you more than a textbook ever did.',
  'Pitch a simple campus solution for student loneliness in under 30 seconds.',
  'If you led an international youth summit for one hour, what rule changes first?',
];

export const SAMPLE_CERTIFICATES = {
  'IU-CERT-2026-0001': {
    id: 'IU-CERT-2026-0001',
    holder: 'Ananya Verma',
    institution: 'Shri Ram College of Commerce, Delhi',
    event: 'National Turncoat Debate Championship',
    achievement: '1st Place, Central Arena Event',
    date: '14 March 2026',
    blocks: 3,
    status: 'Verified (Demo Record)',
  },
  'IU-CERT-2026-0042': {
    id: 'IU-CERT-2026-0042',
    holder: 'Rohan Kulkarni',
    institution: 'COEP Technological University, Pune',
    event: 'InteractUp Live Market Challenge',
    achievement: 'Top Strategic Execution Cohort',
    date: '02 April 2026',
    blocks: 2,
    status: 'Verified (Demo Record)',
  },
  'IU-CERT-2026-0108': {
    id: 'IU-CERT-2026-0108',
    holder: 'Meera Nair',
    institution: 'Christ University, Bengaluru',
    event: 'Pan-India Mystery Audit Cohort',
    achievement: 'Lead Field Observer Credential',
    date: '21 May 2026',
    blocks: 4,
    status: 'Verified (Demo Record)',
  },
};

export const STREAK_LADDER = [
  { min: 0, rank: 'Newcomer', reward: 'Community access and live booth feedback' },
  { min: 1, rank: 'Contender', reward: 'Arena entry and verified participant record' },
  { min: 2, rank: 'Debate Fellow', reward: 'Digital certificate with unique ID' },
  { min: 4, rank: 'Arena Strategist', reward: 'Priority seat in corporate case leagues' },
  { min: 6, rank: 'National Voice', reward: 'International delegation shortlist and LinkedIn badge' },
];

export const COMMITTEE_PRIVILEGES = [
  {
    title: 'Official Executive Offer Letter',
    meta: 'Onboarding credential',
    detail: 'Authenticated appointment letter on formal InteractUp stationery certifying tenure and executive role.',
  },
  {
    title: 'Certificate of Tenure Completion',
    meta: 'End of tenure',
    detail: 'Institutional accreditation awarded upon completing official tenure with a verifiable credential code.',
  },
  {
    title: 'Letter of Recommendation (LOR)',
    meta: 'Performance based',
    detail: 'Reference letter signed by Founders and Board for university admissions, venture grants, and leadership roles.',
  },
  {
    title: 'Executive Alumni Guild',
    meta: 'Lifetime access',
    detail: 'Closed directory connecting past leaders with corporate mentors, venture networks, and private mixers.',
  },
  {
    title: '20-Year Sovereign Board Fund',
    meta: 'Endowment track',
    detail: 'Annual post-tenure allocation calculated on net appreciation points, tenure consistency, and clean standing.',
  },
  {
    title: 'Annual Community Fund',
    meta: 'Contribution ratio',
    detail: 'Dedicated yearly pool distributed at tenure close in exact proportion to verified member contribution.',
  },
];

export const ANNOUNCEMENTS = [
  {
    tag: 'Active slots',
    date: 'Weekly',
    title: 'Fluency Chapters: Mon and Wed speaking cohorts open',
    summary: 'Intensive impromptu speaking and operations coaching capped strictly at 4 speakers per batch for deep feedback.',
    actionLabel: 'Reserve slot',
    preset: 'student',
  },
  {
    tag: 'City chapter',
    date: 'Upcoming',
    title: 'Connect Circle offline mixer in Bengaluru',
    summary: 'Cross-stream student and professional meetup for candid CV diagnostics, referrals, and real friendships.',
    actionLabel: 'Request invite',
    preset: 'student',
  },
  {
    tag: 'National milestone',
    date: '2026',
    title: 'Ecosystem expands past 6,000 members and 45+ campuses',
    summary: 'Uniting live Pan-India field audits, 13 ecosystems, and monthly InteractUp International youth meets.',
    actionLabel: 'Explore impact',
    href: '#ecosystems',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How can students start practicing public speaking for free?',
    a: 'Start right here in the 30-Second Speaker Booth for instant pace and filler-word feedback, then join weekly Fluency Batches, turncoat debates, extempore battles, and Connect Circles at zero cost.',
  },
  {
    q: 'Is InteractUp only for engineering or management students?',
    a: 'No. Cohorts intentionally blend engineering, medical, law, management, commerce, arts, and science students alongside working professionals and early-stage founders.',
  },
  {
    q: 'How do colleges launch an official campus chapter or immersion program?',
    a: 'Deans, IQAC leads, and placement cells can request a chapter proposal directly through the inquiry drawer or model a 2 to 7 day New Delhi Immersion cohort in the interactive estimator.',
  },
  {
    q: 'What kind of live projects can companies assign to InteractUp?',
    a: 'Organizations collaborate with vetted student cohorts for Pan-India Mystery Audits, Fixed Asset Audits, Stock Audits, primary youth market research, campus activations, and branded case leagues.',
  },
  {
    q: 'How are certificates and committee roles verified?',
    a: 'Each official achievement certificate carries a unique verification ID formatted like IU-CERT-2026-0001 so recruiters and universities can confirm credentials without duplicate-name ambiguity.',
  },
];

