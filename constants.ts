import { Project, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'civic-issue',
    title: 'Civic Issue Report System',
    description: 'A responsive web platform designed for reporting and tracking civic issues efficiently.',
    link: 'https://civic-issue-report-system.netlify.app/',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200&fm=webp',
    tags: ['React', 'Management', 'UI/UX']
  },
  {
    id: 'wallvers',
    title: 'Wallvers – Wallpaper Website',
    description: 'A visually immersive wallpaper platform with category-based browsing and optimized performance.',
    link: 'https://wallvers.netlify.app/',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200&fm=webp',
    tags: ['React', 'Performance', 'Immersive']
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description: 'A personal portfolio showcasing creative and technical capabilities with modern UI.',
    link: 'https://shrreeraam-portfolio.netlify.app/',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200&fm=webp',
    tags: ['GSAP', 'Framer Motion', 'Modern UI']
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Website Development',
    description: 'Crafting high-performance digital experiences using cutting-edge frameworks and interaction design.'
  },
  {
    title: 'Portfolio & Business Sites',
    description: 'Bespoke web solutions tailored to elevate brand identities and personal portfolios.'
  },
  {
    title: 'UI Redesign',
    description: 'Modernizing complex interfaces into intuitive, beautiful, and user-centric digital products.'
  },
  {
    title: 'Video Editing & Storytelling',
    description: 'Professional post-production that combines cinematic pacing with impactful visual narratives.'
  },
  {
    title: 'Short Form Content',
    description: 'High-engagement Reels and TikTok content with creative transitions and motion graphics.'
  }
];