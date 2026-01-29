import { Injectable } from '@angular/core';

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  challenges: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface Skill {
  category: string;
  items: {
    name: string;
    level: number;
    icon?: string;
  }[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Hobby {
  name: string;
  description: string;
  icon: string;
}

export interface PortfolioData {
  name: string;
  tagline: string;
  bio: string;
  fullBio: string;
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  hobbies: Hobby[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    twitter: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private data: PortfolioData = {
    name: 'Michelle DT',
    tagline: 'Crafting code with creativity & coffee ☕',
    bio: 'Full-stack developer passionate about building beautiful, functional web experiences.',
    fullBio: `I'm a passionate full-stack developer who loves turning complex problems into elegant solutions. 
    With a keen eye for design and a deep understanding of modern web technologies, I bridge the gap between 
    creativity and functionality. When I'm not coding, you'll find me exploring new technologies, contributing 
    to open-source projects, or perfecting my pour-over coffee technique.`,
    experience: [
      {
        id: '1',
        title: 'Senior Frontend Engineer',
        company: 'TechCorp Solutions',
        period: '2022 - Present',
        description: 'Leading frontend development for enterprise applications',
        achievements: [
          'Architected a component library used across 5 products',
          'Improved application performance by 40%',
          'Mentored 3 junior developers'
        ]
      },
      {
        id: '2',
        title: 'Full-Stack Developer',
        company: 'Digital Innovations',
        period: '2020 - 2022',
        description: 'Developed scalable web applications for various clients',
        achievements: [
          'Built 12+ production applications',
          'Implemented CI/CD pipelines',
          'Reduced bug reports by 60%'
        ]
      }
    ],
    skills: [
      {
        category: 'Frontend',
        items: [
          { name: 'Angular', level: 95, icon: '⚡' },
          { name: 'TypeScript', level: 90, icon: '📘' },
          { name: 'React', level: 85, icon: '⚛️' },
          { name: 'HTML/CSS', level: 95, icon: '🎨' },
          { name: 'Tailwind CSS', level: 88, icon: '🌊' }
        ]
      },
      {
        category: 'Backend',
        items: [
          { name: 'Node.js', level: 85, icon: '🟢' },
          { name: 'Python', level: 80, icon: '🐍' },
          { name: 'PostgreSQL', level: 75, icon: '🐘' },
          { name: 'MongoDB', level: 80, icon: '🍃' }
        ]
      },
      {
        category: 'Tools & DevOps',
        items: [
          { name: 'Git', level: 90, icon: '📦' },
          { name: 'Docker', level: 75, icon: '🐳' },
          { name: 'AWS', level: 70, icon: '☁️' },
          { name: 'CI/CD', level: 80, icon: '🔄' }
        ]
      },
      {
        category: 'Soft Skills',
        items: [
          { name: 'Problem Solving', level: 95, icon: '🧩' },
          { name: 'Team Leadership', level: 85, icon: '👥' },
          { name: 'Communication', level: 90, icon: '💬' },
          { name: 'Creative Thinking', level: 88, icon: '💡' }
        ]
      }
    ],
    projects: [
      {
        id: '1',
        title: 'TaskMaster Pro',
        description: 'A sophisticated project management tool with real-time collaboration features, built with Angular and Node.js.',
        techStack: ['Angular', 'Node.js', 'Socket.io', 'PostgreSQL', 'Docker'],
        challenges: [
          'Implemented real-time synchronization across multiple users',
          'Optimized database queries for handling 10k+ concurrent tasks',
          'Designed an intuitive drag-and-drop interface'
        ],
        imageUrl: '/assets/images/taskmaster.png',
        githubUrl: 'https://github.com/michelledt/taskmaster-pro',
        liveUrl: 'https://taskmaster-pro.demo.com',
        featured: true
      },
      {
        id: '2',
        title: 'Weather Dashboard',
        description: 'Beautiful weather app with detailed forecasts, interactive maps, and personalized recommendations.',
        techStack: ['React', 'TypeScript', 'Weather API', 'Chart.js', 'Tailwind CSS'],
        challenges: [
          'Integrated multiple weather APIs for accurate data',
          'Created responsive charts for weather trends',
          'Implemented location-based notifications'
        ],
        imageUrl: '/assets/images/weather-dashboard.png',
        githubUrl: 'https://github.com/michelledt/weather-dashboard',
        liveUrl: 'https://weather-dashboard.demo.com',
        featured: true
      },
      {
        id: '3',
        title: 'E-Learning Platform',
        description: 'Comprehensive online learning platform with video streaming, quizzes, and progress tracking.',
        techStack: ['Angular', 'Python', 'Django', 'AWS S3', 'WebRTC'],
        challenges: [
          'Built video streaming infrastructure',
          'Implemented real-time quiz functionality',
          'Created adaptive learning algorithms'
        ],
        imageUrl: '/assets/images/e-learning.png',
        githubUrl: 'https://github.com/michelledt/e-learning-platform',
        liveUrl: 'https://e-learning.demo.com',
        featured: false
      }
    ],
    hobbies: [
      {
        name: 'Coffee Brewing',
        description: 'Perfecting pour-over techniques and exploring single-origin beans',
        icon: '☕'
      },
      {
        name: 'Photography',
        description: 'Capturing urban landscapes and street photography',
        icon: '📷'
      },
      {
        name: 'Gaming',
        description: 'Indie games and competitive puzzle games',
        icon: '🎮'
      },
      {
        name: 'Music Production',
        description: 'Creating electronic music and experimenting with synthesizers',
        icon: '🎵'
      },
      {
        name: 'Hiking',
        description: 'Exploring trails and finding peace in nature',
        icon: '🥾'
      },
      {
        name: 'Reading',
        description: 'Sci-fi novels and tech blogs',
        icon: '📚'
      }
    ],
    contact: {
      email: 'michelledt.@example.com',
      github: 'https://github.com/michelledt',
      linkedin: 'https://linkedin.com/in/michelledt',
      twitter: 'https://twitter.com/michelledt_dev'
    }
  };

  getPortfolioData(): PortfolioData {
    return this.data;
  }

  getProjects(): Project[] {
    return this.data.projects;
  }

  getFeaturedProjects(): Project[] {
    return this.data.projects.filter(p => p.featured);
  }

  getSkills(): Skill[] {
    return this.data.skills;
  }

  getExperience(): Experience[] {
    return this.data.experience;
  }

  getHobbies(): Hobby[] {
    return this.data.hobbies;
  }

  getContactInfo() {
    return this.data.contact;
  }
}
