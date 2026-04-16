// Project data for the portfolio. Update URLs and images with your real projects.

export type Project = {
  id: string;
  year: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  image: string;
  technologies: string[];
  icon?: string;
  liveUrl?: string;
  githubUrl?: string;
  tags?: string[];
};

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    year: 2025,
    slug: 'colorful-dashboard',
    title: 'Colorful Analytics Dashboard',
    description:
      'A modular analytics dashboard with realtime charts, responsive UI, and dark mode support.',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
    technologies: ['React', 'Next.js', 'TypeScript', 'D3'],
    icon: '📊',
    liveUrl: 'https://github.com/princefavour',
    githubUrl: 'https://github.com/princefavour',
    tags: ['dashboard', 'data', 'visualization'],
  },
  {
    id: 'p2',
    year: 2024,
    slug: 'ecommerce-preview',
    title: 'E-commerce Store',
    description:
      'A full-featured storefront with product listings, cart management, and Stripe checkout integration.',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop',
    technologies: ['Next.js', 'Tailwind CSS', 'Stripe'],
    icon: '🛒',
    liveUrl: 'https://github.com/princefavour',
    githubUrl: 'https://github.com/princefavour',
    tags: ['shop', 'checkout'],
  },
  {
    id: 'p3',
    year: 2023,
    slug: 'portfolio-site',
    title: 'Personal Portfolio',
    description:
      'This portfolio site — built with Next.js, Framer Motion, and Tailwind CSS to showcase projects and skills.',
    category: 'Website',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    icon: '💼',
    liveUrl: 'https://github.com/princefavour',
    githubUrl: 'https://github.com/princefavour',
    tags: ['portfolio', 'personal'],
  },
];

export default PROJECTS;
