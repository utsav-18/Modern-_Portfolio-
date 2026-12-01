// ============================================================
// PORTFOLIO DATA — Single source of truth for all content
// Edit this file to update any information across the site
// ============================================================

import type { Project, Skill, Achievement, Experience, Certification, NavLink, Social } from '@/types';

// ── Site Config ──────────────────────────────────────────────
export const siteConfig = {
  name: 'Utsav Raj',
  role: 'Full Stack Developer & Cloud Engineer',
  university: 'Alliance University',
  degree: 'B.Tech in Information Technology · Cloud Computing',
  educationDates: '2023–2027',
  cgpa: '8.9',
  resume: '/Resume.pdf',
  tagline: 'I build thoughtful web experiences and the systems that power them.',
  bio: "I'm a B.Tech Information Technology student at Alliance University specializing in Cloud Computing with a CGPA of 8.9. I'm a freelance full-stack developer experienced in building real-world client projects across healthcare, education, sports, and industrial domains using the MERN Stack, Flask, and modern web technologies. I focus on responsive design, SEO, accessibility, and delivering conversion-focused user experiences.",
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
  { name: 'SQL',          category: 'Languages' },
  // Frontend
  { name: 'React.js',     category: 'Frontend' },
  { name: 'HTML',         category: 'Frontend' },
  { name: 'CSS',          category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  // Backend
  { name: 'Node.js',     category: 'Backend' },
  { name: 'Express.js',  category: 'Backend' },
  { name: 'Flask',       category: 'Backend' },
  // Database
  { name: 'MongoDB',     category: 'Database' },
  { name: 'MySQL',       category: 'Database' },
  // Cloud
  { name: 'Microsoft Azure', category: 'Cloud' },
  { name: 'AWS',         category: 'Cloud' },
  { name: 'Oracle Cloud Infrastructure', category: 'Cloud' },
  { name: 'Machine Learning', category: 'AI' },
  { name: 'Generative AI', category: 'AI' },
  { name: 'LLMs', category: 'AI' },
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
    featured: true,
    githubUrl: 'https://github.com/utsav-18/Industrial-Website-',
    liveUrl: 'https://industrialwebsite.vercel.app/',
    image: '/projects-img/hari.webp',
  },
  {
    id: 'savitri-dental',
    title: 'Savitri Dental Hospital & Glow Savitri',
    subtitle: 'Healthcare & Aesthetics Clinic',
    description: 'Designed and developed a premium healthcare website for a dental and facial aesthetics clinic with appointment booking, WhatsApp integration, Google Reviews integration, SEO optimization, accessibility improvements, and mobile-first responsive design.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    category: 'Freelance',
    featured: true,
    githubUrl: 'https://github.com/Muskan-3/Healthcare-website',
    liveUrl: 'https://www.drreemashukla.com',
    image: '/projects-img/health-care.webp',
  },
  {
    id: 'parth-rahi',
    title: 'Parth Rahi',
    subtitle: 'Location-Based Platform',
    description: 'Built a full-stack cab booking platform with REST APIs, real-time route display, and dynamic fare calculation through Google Maps API.',
    techStack: ['React', 'Node.js', 'Express', 'Google Maps API'],
    category: 'Freelance',
    featured: true,
    githubUrl: 'https://github.com/utsav-18/ParthRahi',
    liveUrl: 'https://parthrahi.com/',
    image: '/projects-img/parthrahi.webp',
  },
  {
    id: 'aayrah-tech',
    title: 'Aayrah Tech Workshop',
    subtitle: 'Workshop Registration Platform',
    description: 'Developed a workshop registration platform with Razorpay payment integration, secure enrollment workflows, responsive UI, and optimized user experience.',
    techStack: ['Node.js', 'HTML', 'CSS', 'JavaScript', 'Razorpay'],
    category: 'Freelance',
    featured: true,
    githubUrl: 'https://github.com/utsav-18/NodeAndRazorpay',
    liveUrl: 'https://workshop.aayrahtech.com/',
    image: '/projects-img/aayrah.webp',
  },
  {
    id: 'kvs-kabaddi',
    title: 'KVS Kabaddi Academy',
    subtitle: 'Sports Academy Management',
    description: 'Built a sports academy management platform using Python, Flask, HTML, CSS, and JavaScript. Implemented student registration, admin dashboard, Razorpay payment integration, dark mode, and academy management features.',
    techStack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'Razorpay'],
    category: 'Freelance',
    featured: true,
    githubUrl: 'https://github.com/utsav-18/Kabaddi-Academy',
    image: '/projects-img/kvs.webp',
  },
  {
    id: 'optimize-arpit',
    title: 'Optimize with Arpit',
    subtitle: 'Agency Portfolio Website',
    description: 'Designed and developed a professional portfolio website for a software development agency with modern UI/UX, responsive layouts, and optimized performance.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    category: 'Freelance',
    featured: false,
    githubUrl: 'https://github.com/utsav-18/The_Portfolio',
    liveUrl: 'https://optimizewitharpit.com/',
    image: '/projects-img/arpit.webp',
  },
  {
    id: 'industrial-lubrication',
    title: 'Industrial Lubrication System',
    subtitle: 'Industrial Solutions Website',
    description: 'Created a responsive industrial solutions website focused on lubrication products and services with a clean interface and business-focused presentation.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    category: 'Freelance',
    featured: false,
    githubUrl: 'https://github.com/Muskan-3/Industrial_lubrication_system',
    liveUrl: 'https://nikslubrication.in/',
    image: '/projects-img/lub.webp',
  },
  {
    id: 'mini-airbnb',
    title: 'Mini Airbnb',
    subtitle: 'Accommodation Listing Platform',
    description: 'Built a full-stack accommodation listing platform inspired by Airbnb using Node.js, Express, MongoDB, and EJS. Implemented CRUD operations, RESTful APIs, authentication, dynamic routing, and database integration.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    category: 'Full Stack',
    featured: false,
    githubUrl: 'https://github.com/utsav-18/Mini-Airbnb',
    liveUrl: 'https://mini-airbnb-izxb.onrender.com',
    image: '/projects-img/airbnb.webp',
  },
  {
    id: 'law-firm',
    title: 'Law Firm',
    subtitle: 'Professional Legal Website',
    description: 'Developed a professional law firm website featuring responsive design, service showcase, modern UI, and integrated contact functionality.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    category: 'Freelance',
    featured: false,
    githubUrl: 'https://github.com/utsav-18/law-firm',
    liveUrl: 'https://689d714ec7f21fab5bc44ccf--lawlfirm.netlify.app/',
    image: '/projects-img/lawfirm.webp',
  },
  {
    id: 'urban-guardian-ai',
    title: 'Urban Guardian AI',
    subtitle: 'Emergency Response System · 2026',
    description: 'Developed an AI-powered emergency response system using the Gemini API, Streamlit, and an ESP8266.',
    techStack: ['Gemini API', 'Streamlit', 'ESP8266'],
    category: 'AI/ML',
    featured: false,
  },
  {
    id: 'hybrid-cloud-collision-detection',
    title: 'Hybrid Cloud Collision Detection',
    subtitle: 'Vehicle Safety System · 2025',
    description: 'Engineered a hybrid edge-cloud vehicle safety system, setting up the cloud infrastructure and integrating machine learning models for real-time predictive collision analysis.',
    techStack: ['Python', 'SUMO', 'Machine Learning', 'Cloud Computing'],
    category: 'Cloud',
    featured: false,
  },
  {
    id: 'farmgrade-ai',
    title: 'FarmGrade AI',
    subtitle: 'Crop Quality Grading · 2025',
    description: 'Developed a crop quality grading system that uses machine learning and computer vision.',
    techStack: ['Computer Vision', 'Machine Learning', 'React', 'Node.js'],
    category: 'AI/ML',
    featured: false,
  },
  {
    id: 'rehabtrack',
    title: 'RehabTrack',
    subtitle: 'Stroke Recovery App · 2025',
    description: 'Developed a stroke recovery app using computer vision, augmented reality, and Flutter.',
    techStack: ['Computer Vision', 'Augmented Reality', 'Flutter'],
    category: 'AI/ML',
    featured: false,
  },
];

// ── Achievements ───────────────────────────────────────────────
export const achievements: Achievement[] = [
  {
    id: 'leetcode',
    title: '150+ Problems Solved on LeetCode',
    description: 'Consistently solved data structures and algorithms problems on LeetCode, strengthening problem-solving skills and coding proficiency across multiple difficulty levels.',
    date: '2025',
    type: 'recognition',
    highlight: true,
  },
  {
    id: 'microsoft-ai',
    title: '3rd Prize — Microsoft AI for Good Hackathon',
    description: 'Competed among hundreds of teams and secured 3rd place by building an AI-powered solution addressing real-world civic challenges using Microsoft Azure AI services.',
    date: '2026',
    type: 'award',
    highlight: true,
  },
  {
    id: 'sih-selection',
    title: 'SIH Internal Selection',
    description: 'Selected internally for Smart India Hackathon, demonstrating strong technical skills and the ability to build innovative solutions under competitive pressure.',
    date: '2025',
    type: 'award',
    highlight: true,
  },
  {
    id: 'ibm-internship',
    title: 'IBM AI Sustainability Internship',
    description: 'Completed an internship with IBM through Edunet Foundation, working on AI-driven sustainability solutions and gaining hands-on experience with enterprise AI tools.',
    date: '2025',
    type: 'recognition',
    highlight: true,
  },
  {
    id: 'freelance-delivered',
    title: 'Freelance Projects Delivered',
    description: 'Successfully delivered multiple client projects across healthcare, education, sports, and industrial domains, building production-ready websites and web applications.',
    date: '2025',
    type: 'recognition',
    highlight: false,
  },
  {
    id: 'prakalp',
    title: 'PRAKALP Participation',
    description: 'Participated in PRAKALP, showcasing project-building skills and collaborative development in a competitive academic environment.',
    date: '2024',
    type: 'award',
    highlight: false,
  },
];

// ── Experience ─────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: 'freelance',
    role: 'Freelance Full Stack Developer',
    company: 'Self-Employed · Multiple Clients',
    duration: '2025 — Present',
    type: 'freelance',
    description: [
      'Delivered client websites and web applications across healthcare, education, sports, and industrial domains.',
      'Built responsive, accessible user interfaces using React.js, Tailwind CSS, and modern front-end practices.',
      'Created secure backend APIs using Node.js, Express.js, and Flask with MongoDB and MySQL database integration.',
      'Integrated Razorpay payments, WhatsApp workflows, Google Maps API, and admin dashboards into client projects.',
      'Focused on responsive design, SEO, accessibility, and performance optimization for conversion-focused user experiences.',
    ],
    skills: ['React.js', 'Node.js', 'Express.js', 'Flask', 'MongoDB', 'Tailwind CSS', 'Razorpay', 'Google Maps API'],
  },
  {
    id: 'ibm-edunet',
    role: 'AI Sustainability Intern',
    company: 'IBM – Edunet Foundation',
    duration: '2025',
    type: 'internship',
    description: [
      'Worked on AI-driven sustainability solutions as part of the IBM Edunet Foundation program.',
      'Gained hands-on experience with enterprise AI tools and sustainability-focused applications.',
      'Collaborated with cross-functional teams to develop and present AI-powered prototypes.',
    ],
    skills: ['AI', 'Python', 'Sustainability', 'Enterprise Tools'],
  },
  {
    id: 'edunet-frontend',
    role: 'Frontend Web Development Intern',
    company: 'Edunet Foundation',
    duration: '2025',
    type: 'internship',
    description: [
      'Developed responsive web interfaces and interactive components during the Edunet Foundation internship.',
      'Applied modern HTML, CSS, and JavaScript best practices to build accessible and user-friendly web pages.',
      'Collaborated with mentors to improve code quality, performance, and design consistency.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
];

// ── Certifications ─────────────────────────────────────────────
export const certifications: Certification[] = [
  {
    id: 'azure',
    name: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    date: '2024',
  },
  {
    id: 'oci',
    name: 'OCI Foundations Associate',
    issuer: 'Oracle Cloud',
    date: '2024',
  },
  {
    id: 'nptel-ml',
    name: 'Introduction to Machine Learning',
    issuer: 'NPTEL (Top 5%)',
    date: '2024',
  },
  {
    id: 'nptel-dbms',
    name: 'Database Management Systems',
    issuer: 'NPTEL',
    date: '2024',
  },
  {
    id: 'ibm-ai',
    name: 'IBM AI & Sustainability',
    issuer: 'IBM',
    date: '2025',
  },
  {
    id: 'ibm-web',
    name: 'IBM Web Development Fundamentals',
    issuer: 'IBM',
    date: '2025',
  },
  {
    id: 'infosys-cloud',
    name: 'Cloud Computing',
    issuer: 'Infosys',
    date: '2024',
  },
  {
    id: 'gfg-python',
    name: 'Python Programming',
    issuer: 'GeeksforGeeks',
    date: '2024',
  },
];
