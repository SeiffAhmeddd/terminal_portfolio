import type { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  name: 'Seif Ahmed',
  title: 'Software Engineering Student',
  interests: ['AI', 'Machine Learning', 'DevOps'],
  
  experience: [
    {
      company: 'Elevvo',
      role: 'Machine Learning Intern',
      period: 'September 2025',
      description: 'Completed the 1-month Machine Learning Internship Program, demonstrating dedication and high performance in ML tasks.',
      link: 'https://www.linkedin.com/posts/seifahmedd_machinelearning-ai-internshipexperience-activity-7379234401848541184-E6y6?utm_source=share&utm_medium=member_desktop&rcm=ACoAADeANJQB_r-67Bt4hU7xhAp2m169tFGqg9k',
    },
    {
      company: 'Sprints | Microsoft',
      role: 'AI and Machine Learning Intern',
      period: 'September - December 2025',
      description: 'Successfully completed the Sprints x Microsoft Summer Camp - AI and Machine Learning (40 hrs), gaining hands-on experience in AI and ML technologies.',
      link: 'https://www.linkedin.com/posts/seifahmedd_ai-machinelearning-datascience-activity-7377316185689718784-IP96?utm_source=share&utm_medium=member_desktop&rcm=ACoAADeANJQB_r-67Bt4hU7xhAp2m169tFGqg9k',
    },
    {
      company: 'SaiKet Systems',
      role: 'Machine Learning Intern',
      period: 'August - September 2025',
      description: 'Served as a Machine Learning Intern, displaying exceptional analytical thinking and data modeling skills.',
      link: 'https://www.linkedin.com/posts/seifahmedd_machinelearning-internship-artificialintelligence-activity-7377688094180982784-xtrz?utm_source=share&utm_medium=member_desktop&rcm=ACoAADeANJQB_r-67Bt4hU7xhAp2m169tFGqg9k',
    },
  ],
  
  skills: {
    languages: ['Python', 'TypeScript', 'JavaScript', 'C++', 'HTML5', 'CSS3', 'SQL'],
    frameworks: ['Next.js', 'React', 'Tailwind CSS', 'TensorFlow', 'Scikit-learn', 'Pandas', 'Streamlit'],
    interests: ['Artificial Intelligence', 'Deep Learning', 'Computer Vision', 'Web Development', 'DevOps'],
  },
  
  projects: [
    {
      name: 'Audiva Music Player',
      description: 'A web-based music player with playlists, favorites, and local storage using IndexedDB.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'IndexedDB', 'Data Structures', 'Algorithms'],
      github: 'https://github.com/SeiffAhmeddd/Audiva',
    },
    {
      name: 'E-Commerce Website with Admin Panel',
      description: 'A complete, modern e-commerce platform built with Next.js 14, featuring a clean white theme and comprehensive admin dashboard.',
      technologies: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Prisma', 'NextAuth.js', 'Zustand'],
      github: 'https://github.com/SeiffAhmeddd/e-commerce-website',
    },
    {
      name: 'Heart Disease Prediction',
      description: 'An end-to-end ML pipeline for heart disease risk prediction with 85% accuracy and an interactive Streamlit UI.',
      technologies: ['Python', 'Scikit-learn', 'Streamlit', 'Pandas', 'NumPy'],
      github: 'https://github.com/SeiffAhmeddd/Heart-Disease-Prediction',
    },
    {
      name: 'Traffic Sign Classification',
      description: 'Deep learning model for traffic sign recognition achieving 95%+ accuracy using CNNs on the GTSRB dataset.',
      technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Pandas'],
      github: 'https://github.com/SeiffAhmeddd/traffic_sign_classifier',
    },
  ],
  
  contact: {
    email: 'seifahmed.elsyed@gmail.com',
    github: 'github.com/SeiffAhmeddd',
    linkedin: 'linkedin.com/in/seifahmedd',
    linktree: 'linktr.ee/seif_ahmed',
  },
};
