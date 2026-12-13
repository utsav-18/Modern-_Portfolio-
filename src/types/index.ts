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
  category: 'Core CS' | 'Languages' | 'Frontend' | 'Backend' | 'Database' | 'Cloud' | 'AI' | 'Tools';
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  category: 'Full Stack' | 'AI/ML' | 'Cloud' | 'IoT' | 'DevOps' | 'Freelance';
  client?: string;
  award?: string;
  liveStatus?: string;
  githubUrl?: string;
  liveUrl?: string;
  screenshots?: readonly string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date?: string;
  type: 'award' | 'certification' | 'recognition';
  highlight: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  status?: 'Offer Received' | 'Joined';
  description: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  credentialUrl?: string;
}

export interface Education {
  id: string;
  institution: string;
  program: string;
  duration: string;
  location: string;
  result: string;
}
