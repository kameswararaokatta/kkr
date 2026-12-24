export interface ProjectItem {
  id: string;
  index: string;
  code: string;
  title: string;
  date: string;
  status: 'Completed' | 'Ongoing';
  role: string;
  summary: string;
  highlights: string[];
  tags: string[];
  image: string;
  imageAlt: string;
  metricBadge?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  focus: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  badge: string;
  course: string;
  issuer: string;
  partnerInstitute: string;
  duration: string;
  score: string;
  scorePercent: number;
  assignmentsScore: string;
  examScore: string;
  certificateId: string;
  candidatesCertified: string;
  creditsRecommended: string;
  pdfPath: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  rank: string;
  title: string;
  context: string;
  highlight: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  scoreLabel: string;
  scoreValue: string;
}

export const PROFILE = {
  name: 'Katta Lakshmi Kameswara Rao',
  shortName: 'Kameswara Rao',
  monogram: 'KR',
  title: 'IoT & Embedded Systems Developer',
  tagline: 'I build IoT projects and turn real-time sensor data into web dashboards.',
  aboutHeading: 'Beyond Code. Into Hardware.',
  about:
    'B.Tech ECE (IoT) graduate, 2026. Creative, detail-oriented and quick to learn. I take full ownership of my projects, alone or in a team.',
  photoPath: '/profile.jpeg',
  resumePath: '/resume.pdf',
  location: 'Machilipatnam, India',
  email: 'kameswararaokatta@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lakshmi-kameswara-rao-katta-2b780b2a0/',
  github: 'https://github.com/kameswararaokatta',
} as const;

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-tobacco-curing-chamber',
    index: '01',
    code: 'PRJ-01',
    title: 'IoT-Based Smart Tobacco Curing Chamber',
    date: 'Jun–Aug 2024',
    status: 'Completed',
    role: 'Lead Developer & Circuit Designer',
    summary:
      'Real-time web dashboard, remote control and cloud monitoring, improving energy efficiency and automation.',
    highlights: [
      'Real-time web dashboard for live monitoring',
      'Remote control and cloud monitoring workflow',
      'Focused on improving energy efficiency and automation',
    ],
    tags: ['IoT', 'Circuit Design', 'Web Dashboard', 'Cloud Monitoring', 'Remote Control'],
    image: '/images/project-tobacco-chamber.jpg',
    imageAlt: 'Studio render of the IoT-Based Smart Tobacco Curing Chamber controller hardware',
  },
  {
    id: 'smart-drainage-monitoring',
    index: '02',
    code: 'PRJ-02',
    title: 'Smart Drainage Monitoring & Alert System, IoT + GSM',
    date: 'Feb 2025',
    status: 'Completed',
    role: 'IoT Developer',
    summary:
      'Water level, flow rate and hazardous gas detection, flood warnings from time-series data, automated alerts.',
    highlights: [
      'Water level, flow rate, and hazardous gas detection',
      'Flood warnings derived from time-series data',
      'Automated GSM-based alert notifications',
    ],
    tags: ['IoT', 'GSM', 'Water Level', 'Flow Rate', 'Gas Detection', 'Time-Series Data'],
    image: '/images/project-smart-drainage.jpg',
    imageAlt: 'Studio render of the Smart Drainage Monitoring and Alert System IoT + GSM node',
  },
  {
    id: 'industrial-gas-leakage-alert',
    index: '03',
    code: 'PRJ-03',
    title: 'IoT Gas Leakage Alert System for Industries',
    date: 'Mar 2024',
    status: 'Completed',
    role: 'IoT Developer',
    summary:
      'Multi-gas detection, automatic valve shut-off, SMS/call alerts and a mobile app.',
    highlights: [
      'Multi-gas detection for industrial safety monitoring',
      'Automatic valve shut-off response mechanism',
      'SMS/call alerts paired with a mobile app interface',
    ],
    tags: ['IoT', 'Multi-Gas Detection', 'Automatic Valve Shut-Off', 'SMS / Call Alerts', 'Mobile App'],
    image: '/images/project-gas-safety.jpg',
    imageAlt: 'Studio render of the IoT Gas Leakage Alert System with automatic shut-off valve',
  },
  {
    id: 'virtual-clothes-try-on',
    index: '04',
    code: 'PRJ-04',
    title: 'Virtual Clothes Try-On System',
    date: 'Ongoing',
    status: 'Ongoing',
    role: 'Team Member',
    summary:
      'Real-time pose detection, garment overlay, size recommendation, 30% lower latency.',
    highlights: [
      'Real-time pose detection pipeline',
      'Garment overlay and size recommendation',
      'Achieved 30% lower latency',
    ],
    tags: ['Pose Detection', 'Garment Overlay', 'Size Recommendation', 'Real-Time'],
    image: '/images/project-virtual-tryon.jpg',
    imageAlt: 'Concept render of the Virtual Clothes Try-On System with skeletal pose detection overlay',
    metricBadge: '30% lower latency',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'smartbridge-apsche',
    role: 'Data Analytics Virtual Intern',
    organization: 'SmartBridge with APSCHE',
    period: 'May–Jun 2025',
    focus: 'SQL, Tableau, dashboards',
    highlights: [
      'SQL querying and structured data analysis',
      'Interactive dashboard creation using Tableau',
    ],
  },
  {
    id: 'ab-tech-ville-remote',
    role: 'Technical Support Intern (Remote)',
    organization: 'AB Tech Ville LLP',
    location: 'Remote',
    period: 'Jun 2024–Jul 2025',
    focus: 'IoT product support and remote configuration',
    highlights: [
      'Technical support for deployed IoT products',
      'Remote device configuration and issue resolution',
    ],
  },
  {
    id: 'ab-tech-ville-hyd',
    role: 'Technical Intern',
    organization: 'AB Tech Ville LLP',
    location: 'Hyderabad',
    period: 'May–Jun 2024',
    focus: 'IoT development, hardware testing and debugging',
    highlights: [
      'Hands-on IoT development workflows',
      'Hardware testing, validation, and debugging',
    ],
  },
  {
    id: 'amara-raja',
    role: 'Assistant Technician',
    organization: 'Amara Raja Group',
    location: 'Tirupati',
    period: 'Oct 2021–Nov 2022',
    focus: 'Railway power systems testing and maintenance',
    highlights: [
      'Testing of railway power systems',
      'Scheduled maintenance and reliability checks',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    index: '01',
    category: 'Programming',
    subtitle: 'Core languages',
    items: ['C', 'Python'],
  },
  {
    id: 'embedded-iot',
    index: '02',
    category: 'Embedded & IoT',
    subtitle: 'Hardware, sensors & protocols',
    items: ['Arduino', 'ESP32', 'ESP8266', 'GSM', 'sensors', 'UART', 'SPI', 'I2C', 'MQTT'],
  },
  {
    id: 'web',
    index: '03',
    category: 'Web',
    subtitle: 'Interface markup & styling',
    items: ['HTML', 'CSS'],
  },
  {
    id: 'data-cloud',
    index: '04',
    category: 'Data & Cloud',
    subtitle: 'Storage, querying & dashboards',
    items: ['MySQL', 'Firebase', 'SQL', 'Tableau'],
  },
  {
    id: 'tools',
    index: '05',
    category: 'Tools',
    subtitle: 'Engineering, simulation & design',
    items: ['VS Code', 'Arduino IDE', 'Wokwi', 'Multisim', 'Tinkercad', 'MS Office', 'Canva', 'Photoshop'],
  },
];

export const TOTAL_SKILL_COUNT = SKILL_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-privacy-security-osm',
    badge: 'Elite',
    course: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    partnerInstitute: 'IIIT Hyderabad · SWAYAM (MoE, Govt. of India)',
    duration: '12 weeks (January–April 2025)',
    score: '70/100',
    scorePercent: 70,
    assignmentsScore: '23.97/25',
    examScore: '45.75/75',
    certificateId: 'NPTEL25CS79S645900444',
    candidatesCertified: '10,457',
    creditsRecommended: '3 or 4',
    pdfPath: '/certificates/nptel-privacy-security.pdf',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'webthings-hackathon',
    index: '01',
    rank: '1st Place',
    title: 'WebThings Hackathon',
    context: 'Hackathon',
    highlight: true,
  },
  {
    id: 'project-expo-iot',
    index: '02',
    rank: '1st Place',
    title: 'Project Expo, Dept. of IoT',
    context: 'Department of IoT',
    highlight: true,
  },
  {
    id: 'sih-2024',
    index: '03',
    rank: '1st Place',
    title: 'Smart India Hackathon 2024',
    context: 'College level',
    highlight: true,
  },
  {
    id: 'top-10-entrepreneurial',
    index: '04',
    rank: 'Top 10',
    title: 'Entrepreneurial Students in the College',
    context: 'College recognition',
    highlight: false,
  },
  {
    id: 'logo-design',
    index: '05',
    rank: '1st Place',
    title: 'Logo Design Competition',
    context: 'Design competition',
    highlight: false,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech ECE (IoT)',
    institution: 'Seshadri Rao Gudlavalleru Engineering College',
    year: '2026',
    scoreLabel: 'CGPA',
    scoreValue: '6.77',
  },
  {
    id: 'diploma',
    degree: 'Diploma in ECE',
    institution: 'Nuzvid Polytechnic College',
    year: '2022',
    scoreLabel: 'Percentage',
    scoreValue: '69.23%',
  },
  {
    id: 'ssc',
    degree: 'SSC',
    institution: 'ZPHS Arthamuru',
    year: '2019',
    scoreLabel: 'GPA',
    scoreValue: '8.7',
  },
];

export const STATS = [
  { label: 'Projects', value: String(PROJECTS.length).padStart(2, '0'), note: '3 completed · 1 ongoing' },
  { label: 'Roles', value: String(EXPERIENCE.length).padStart(2, '0'), note: 'Internships & Technician' },
  { label: 'Skills & Tools', value: String(TOTAL_SKILL_COUNT), note: 'Across 5 groups' },
  { label: 'Achievements', value: String(ACHIEVEMENTS.length).padStart(2, '0'), note: 'Hackathons & Honors' },
  { label: 'Certification', value: String(CERTIFICATIONS.length).padStart(2, '0'), note: 'NPTEL Elite · 70/100' },
] as const;
