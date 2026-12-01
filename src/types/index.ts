export interface Social {
  label: string;
  icon: 'github' | 'linkedin' | 'mail' | 'leetcode';
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'Database' | 'Cloud' | 'AI' | 'Tools';
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  category: 'Full Stack' | 'AI/ML' | 'Cloud' | 'IoT' | 'DevOps' | 'Freelance';
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'award' | 'certification' | 'recognition';
  highlight: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  type: 'internship' | 'freelance' | 'education' | 'leadership';
  description: string[];
  skills: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}
