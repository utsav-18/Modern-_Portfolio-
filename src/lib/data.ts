// ============================================================
// PORTFOLIO DATA — Single source of truth for all content
// Edit this file to update any information across the site
// ============================================================

import type { Project, Skill, Achievement, Education, Experience, Certification, NavLink, Social } from '@/types';

export const education = [
  {
    id: 'alliance', institution: 'Alliance University',
    program: 'B.Tech in Information Technology · Cloud Computing',
    duration: '2023–2027', location: 'Bengaluru, India', result: '8.9 CGPA',
  },
  {
    id: 'mahabiri', institution: 'Mahabiri Saraswati Vidya Mandir',
    program: 'Class XII (CBSE)', duration: '2023', location: 'Siwan, Bihar', result: '79.4%',
  },
  {
    id: 'vatayan', institution: 'Vatayan School',
    program: 'Class X (CBSE)', duration: '2021', location: 'Siwan, Bihar', result: '82.2%',
  },
] as const satisfies readonly Education[];

export const siteConfig = {
  name: 'Utsav Raj',
  role: 'Full Stack Developer & Cloud Engineer',
  tagline: 'I build full-stack applications, REST APIs, and cloud-based systems.',
  bio: [
    'I’m Utsav, a B.Tech Information Technology student specializing in Cloud Computing at Alliance University and a freelance full-stack developer.',
    'My foundations include data structures and algorithms, object-oriented programming, operating systems, and database management. I work with C++, Python, and JavaScript and have built full-stack applications, REST APIs, and cloud-based systems through projects, internships, and freelance work.',
    'I’ve built client websites and applications in healthcare, education, sports, and industry. I enjoy debugging and solving problems with clear, maintainable code. I’m currently exploring AWS and applied AI.',
  ],
  location: 'India',
  email: 'utsavrajdocx@gmail.com',
  available: true,
};

// ── Social Links ─────────────────────────────────────────────
export const socials: Social[] = [
  { label: 'GitHub',   icon: 'github',   url: 'https://github.com/utsav-18' },
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/utsav-raj-324b2b2a2/' },
  { label: 'Email',    icon: 'mail',     url: `mailto:${siteConfig.email}` },
];

// ── Navigation ───────────────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

// ── Skills ────────────────────────────────────────────────────
export const skills: Skill[] = [
  // Languages
  { name: 'Python',      category: 'Languages' },
  { name: 'JavaScript',   category: 'Languages' },
  { name: 'C++',          category: 'Languages' },
  // Core computer science
  { name: 'Data Structures & Algorithms', category: 'Core CS' },
  { name: 'Object-Oriented Programming', category: 'Core CS' },
  { name: 'Database Management Systems', category: 'Core CS' },
  { name: 'Operating Systems', category: 'Core CS' },
  // Frontend
  { name: 'React', category: 'Frontend' },
  { name: 'HTML',         category: 'Frontend' },
  { name: 'CSS',          category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  // Backend
  { name: 'Node.js',     category: 'Backend' },
  { name: 'Express.js',  category: 'Backend' },
  { name: 'Flask',       category: 'Backend' },
  // Database
  { name: 'SQL',         category: 'Database' },
  { name: 'MongoDB',     category: 'Database' },
  { name: 'MySQL',       category: 'Database' },
  // Cloud
  { name: 'Microsoft Azure', category: 'Cloud' },
  { name: 'AWS',         category: 'Cloud' },
  { name: 'Oracle Cloud Infrastructure', category: 'Cloud' },
  { name: 'Machine Learning', category: 'AI' },
  { name: 'Generative AI', category: 'AI' },
  { name: 'Large Language Models (LLMs)', category: 'AI' },
  // Tools
  { name: 'Docker', category: 'Tools' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'Git',             category: 'Tools' },
  { name: 'GitHub',          category: 'Tools' },
  { name: 'Razorpay',        category: 'Tools' },
  { name: 'Google Maps API', category: 'Tools' },
];

// ── Projects ──────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: 'hari-engineering',
    title: 'Hari Engineering',
    subtitle: 'Industrial Hydraulic Solutions',
    description: 'Designed and developed a modern industrial engineering website for Hari Engineering in Jamshedpur, showcasing hydraulic equipment, maintenance and refurbishment services, quote request workflows, and WhatsApp integration with a responsive dark-themed UI.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    category: 'Freelance',
    githubUrl: 'https://github.com/utsav-18/Industrial-Website-',
    liveUrl: 'https://industrialwebsite.vercel.app/',
    screenshots: ['/projects-img/hari.webp'],
  },
  {
    id: 'savitri-dental',
    title: 'Savitri Dental Hospital & Glow Savitri',
    subtitle: 'Healthcare & Aesthetics Clinic',
    description: 'Designed and developed a premium healthcare website for a dental and facial aesthetics clinic with appointment booking, WhatsApp integration, Google Reviews integration, SEO optimization, accessibility improvements, and mobile-first responsive design.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    category: 'Freelance',
    githubUrl: 'https://github.com/Muskan-3/Healthcare-website',
    liveUrl: 'https://www.drreemashukla.com/',
    screenshots: ['/projects-img/health-care.webp'],
  },
  {
    id: 'parth-rahi',
    title: 'Parthrahi',
    subtitle: 'Cab, Bus Seat & Tour Booking Platform · 2026',
    description: 'Built a full-stack MERN cab, bus seat booking, and tour & travel platform with REST APIs for reservations and backend operations. Features interactive bus seat selection, Google Maps route visualization and dynamic fare calculation, Razorpay payment integration, automated ticket generation, and a comprehensive admin panel.',
    techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs', 'Google Maps API', 'Razorpay'],
    category: 'Freelance',
    githubUrl: 'https://github.com/utsav-18/ParthRahi',
    liveUrl: 'https://www.parthrahi.com/',
    screenshots: ['/projects-img/parthrahi.webp'],
  },
  {
    id: 'aayrah-tech',
    title: 'Aayrah Tech Workshop',
    subtitle: 'Workshop Registration Platform',
    description: 'Developed a workshop registration platform with Razorpay payment integration, secure enrollment workflows, responsive UI, and optimized user experience.',
    techStack: ['Node.js', 'HTML', 'CSS', 'JavaScript', 'Razorpay'],
    category: 'Freelance',
    githubUrl: 'https://github.com/utsav-18/NodeAndRazorpay',
    client: 'Aayrah Tech',
    liveStatus: 'Published landing page',
    liveUrl: 'https://workshop.aayrahtech.com/',
    screenshots: ['/projects-img/aayrah.webp'],
  },
  {
    id: 'kvs-kabaddi',
    title: 'KVS Kabaddi Academy',
    subtitle: 'Sports Academy Management',
    description: 'Built a sports academy management platform using Python, Flask, HTML, CSS, and JavaScript. Implemented student registration, admin dashboard, Razorpay payment integration, dark mode, and academy management features.',
    techStack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'Razorpay'],
    category: 'Freelance',
    githubUrl: 'https://github.com/utsav-18/Kabaddi-Academy',
    liveUrl: 'https://kvsacademy.org/',
    screenshots: ['/projects-img/kvs.webp'],
  },
  {
    id: 'optimize-arpit',
    title: 'Optimize with Arpit',
    subtitle: 'Digital Marketing Website',
    description: 'Built a responsive portfolio that presents Optimize with Arpit’s digital marketing services and case studies.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    category: 'Freelance',
    githubUrl: 'https://github.com/utsav-18/The_Portfolio',
    liveUrl: 'https://optimizewitharpit.com/',
    screenshots: ['/projects-img/arpit.webp'],
  },
  {
    id: 'industrial-lubrication',
    title: 'Industrial Lubrication System',
    subtitle: 'Industrial Solutions Website',
    description: 'Created a responsive industrial solutions website focused on lubrication products and services with a clean interface and business-focused presentation.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    category: 'Freelance',
    githubUrl: 'https://github.com/Muskan-3/Industrial_lubrication_system',
    client: 'NIKS Lubrication Pump Systems',
    liveUrl: 'https://nikslubrication.in/',
    screenshots: ['/projects-img/lub.webp'],
  },
  {
    id: 'mini-airbnb',
    title: 'Mini Airbnb',
    subtitle: 'Accommodation Listing Platform',
    description: 'Built a full-stack accommodation listing platform inspired by Airbnb using Node.js, Express, MongoDB, and EJS. Implemented CRUD operations, RESTful APIs, authentication, dynamic routing, and database integration.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/utsav-18/Mini-Airbnb',
    liveUrl: 'https://mini-airbnb-izxb.onrender.com',
    screenshots: ['/projects-img/airbnb.webp'],
  },
  {
    id: 'law-firm',
    title: 'ALAW',
    subtitle: 'Professional Legal Website',
    description: 'Developed a professional law firm website featuring responsive design, service showcase, modern UI, and integrated contact functionality.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    category: 'Freelance',
    githubUrl: 'https://github.com/utsav-18/law-firm',
    liveStatus: 'Published preview',
    liveUrl: 'https://689d714ec7f21fab5bc44ccf--lawlfirm.netlify.app/',
    screenshots: ['/projects-img/lawfirm.webp'],
  },
  {
    id: 'urban-guardian-ai',
    title: 'Urban Guardian AI',
    subtitle: 'Emergency Response System · 2026',
    description: 'Built an AI-powered emergency response system with the Gemini API and Streamlit. Integrated ESP8266-based hardware interaction to support rapid emergency detection and response.',
    techStack: ['Gemini API', 'Streamlit', 'ESP8266'],
    category: 'AI/ML',
    screenshots: ['/projects-img/urban-guardian.jpg'],
  },
  {
    id: 'hybrid-cloud-collision-detection',
    title: 'Hybrid Cloud Collision Detection',
    subtitle: 'Vehicle Safety System · 2025',
    description: 'Developed a hybrid edge-cloud vehicle safety system using Python and SUMO. Contributed to cloud infrastructure and system integration, including machine learning models for real-time predictive collision analysis.',
    techStack: ['Python', 'SUMO', 'Machine Learning', 'Cloud Computing'],
    category: 'Cloud',
    screenshots: ['/projects-img/collision-detection.jpg'],
  },
  {
    id: 'farmgrade-ai',
    title: 'FarmGrade AI',
    subtitle: 'Crop Quality Grading · 2025',
    description: 'Trained computer vision models to classify agricultural produce by quality grade and built a full-stack interface with React and Node.js.',
    techStack: ['Computer Vision', 'Machine Learning', 'React', 'Node.js'],
    category: 'AI/ML',
    screenshots: ['/projects-img/farmgrade.jpg'],
  },
  {
    id: 'rehabtrack',
    title: 'RehabTrack',
    subtitle: 'Stroke Recovery App · College-Funded · 2026',
    liveStatus: 'College-funded project',
    description: 'Developed a college-funded stroke recovery platform using computer vision, augmented reality, and Flutter. Tracks body movement with pose estimation, detects facial expressions via emotion analysis, classifies recovery progress, stores patient records, and provides a separate doctor dashboard app.',
    techStack: ['Computer Vision', 'Augmented Reality', 'Flutter'],
    category: 'AI/ML',
    githubUrl: 'https://github.com/utsav-18/Stroke-Recovery-App',
    screenshots: ['/projects-img/rehabtrack.jpg'],
  },
  {
    id: 'ascend',
    title: 'ASCEND',
    subtitle: 'AI Hiring & Skill-Gap Platform · 2026',
    award: '3rd Prize · Microsoft AI for Good Hackathon',
    description: 'Developed at the Microsoft AI for Good Hackathon (won 3rd Prize) with Team ALT F4 and refined through mentoring sessions at Microsoft Bengaluru. ASCEND is an AI hiring and skill-gap platform using a 4-agent FastAPI + Gemini pipeline to parse CVs, score skill gaps against live market demand, generate proctored tests, and recommend Microsoft Learn courses.',
    techStack: ['React', 'FastAPI', 'Python', 'Gemini API', 'SQLAlchemy', 'Redis', 'Azure'],
    category: 'AI/ML',
    githubUrl: 'https://github.com/ssundxr/ascend',
    screenshots: ['/projects-img/ascend.jpg'],
  },
];

// ── Achievements ───────────────────────────────────────────────
export const achievements: Achievement[] = [
  {
    id: 'microsoft-ai',
    title: '3rd Prize — Microsoft AI for Good Hackathon',
    description: 'Won 3rd Prize at the Microsoft AI for Good Hackathon in 2026 for developing ASCEND, an AI hiring and skill-gap platform.',
    date: '2026',
    type: 'award',
    highlight: true,
  },
  {
    id: 'leetcode',
    title: '180+ Problems Solved on LeetCode',
    description: 'Practiced data structures and algorithms across a range of problem difficulties.',
    type: 'recognition',
    highlight: false,
  },
  {
    id: 'hackarena',
    title: 'HackArena 2.0 (Ignite Room)',
    description: 'Shortlisted for the zonal round.',
    type: 'recognition',
    highlight: false,
  },
  {
    id: 'sih-selection',
    title: 'Smart India Hackathon — Internal Selection',
    description: 'Selected in the internal round for Smart India Hackathon 2025.',
    date: '2025',
    type: 'recognition',
    highlight: false,
  },
  {
    id: 'ibm-workshop',
    title: 'IBM AI Workshop',
    description: 'Shortlisted for the workshop.',
    type: 'recognition',
    highlight: false,
  },
  {
    id: 'ibm-internship',
    title: 'IBM AI Sustainability Internship',
    description: 'Completed the AI Sustainability internship through Edunet Foundation.',
    date: '2025',
    type: 'recognition',
    highlight: false,
  },
  {
    id: 'freelance-delivered',
    title: 'Freelance Projects Delivered',
    description: 'Delivered client websites and applications across healthcare, education, sports, and industrial sectors.',
    date: '2025',
    type: 'recognition',
    highlight: false,
  },
  {
    id: 'prakalp',
    title: 'PRAKALP Participation',
    description: 'Participated in PRAKALP, showcasing project-building skills and collaborative development in an academic setting.',
    date: '2024',
    type: 'recognition',
    highlight: false,
  },
];

// ── Experience ─────────────────────────────────────────────────
export const latestMilestone = {
  id: 'eurofins',
  company: 'Eurofins Scientific',
  role: 'Associate Software Developer',
  location: 'Bengaluru, Karnataka, India',
  status: 'Offer Received',
  duration: '2026',
  description: [
    'Received an offer for the Associate Software Developer position at Eurofins Scientific, marking an important milestone in my professional software engineering journey.',
  ],
} satisfies Experience;

export const experiences: Experience[] = [
  latestMilestone,
  {
    id: 'freelance',
    role: 'Full Stack Developer',
    company: 'Freelance Developer',
    duration: '2025–Present',
    location: 'Remote',
    description: [
      'Designed and shipped MERN stack applications and REST APIs for coaching institutes, a Kabaddi academy, and industrial clients.',
    ],
  },
  {
    id: 'ibm-edunet',
    role: 'AI Sustainability Intern',
    company: 'IBM – Edunet Foundation',
    duration: '2025',
    location: 'Remote',
    description: ['Applied machine learning to build AI-driven solutions for environmental sustainability challenges.'],
  },
  {
    id: 'edunet-frontend',
    role: 'Frontend Web Development Intern',
    company: 'Edunet Foundation',
    duration: '2025',
    location: 'Remote',
    description: ['Built responsive web applications, gaining hands-on experience across frontend and backend development.'],
  },
];

export const certifications: Certification[] = [
  { id: 'azure', name: 'Microsoft Azure Fundamentals', issuer: 'Microsoft' },
  { id: 'oci', name: 'OCI Foundations Associate', issuer: 'Oracle Cloud' },
  { id: 'nptel-ml', name: 'Introduction to Machine Learning (Top 5%)', issuer: 'NPTEL' },
  { id: 'nptel-dbms', name: 'Database Management Systems', issuer: 'NPTEL' },
  { id: 'ibm-web', name: 'Web Development Fundamentals', issuer: 'IBM' },
  { id: 'infosys-cloud', name: 'Cloud Computing', issuer: 'Infosys' },
  { id: 'gfg-python', name: 'Python Programming', issuer: 'GeeksforGeeks' },
];
