export interface CommandOutput {
  id: string;
  command: string;
  output: string;
  timestamp: Date;
}

export interface Command {
  name: string;
  description: string;
  execute: () => string;
}

export interface PortfolioData {
  name: string;
  title: string;
  interests: string[];
  experience: Experience[];
  skills: Skills;
  projects: Project[];
  contact: Contact;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  link?: string;
}

export interface Skills {
  languages: string[];
  frameworks: string[];
  interests: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
}

export interface Contact {
  email: string;
  github: string;
  linkedin: string;
  linktree?: string;
}
