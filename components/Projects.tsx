'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Globe, ShoppingCart, Database, Building2, Smartphone } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, secure payment processing, and admin dashboard.',
      technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Full Stack',
      icon: <ShoppingCart className="w-6 h-6" />,
    },
    {
      title: 'Task Management System',
      description: 'Collaborative project management tool with real-time updates, team collaboration features, and productivity analytics.',
      technologies: ['React', 'TypeScript', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d79?w=800&h=600&fit=crop',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Web App',
      icon: <Building2 className="w-6 h-6" />,
    },
    {
      title: 'Real Estate Platform',
      description: 'Modern property listing and management platform with advanced search, virtual tours, and mortgage calculator.',
      technologies: ['Next.js', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'AWS S3', 'Mapbox'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Full Stack',
      icon: <Globe className="w-6 h-6" />,
    },
    {
      title: 'Healthcare Dashboard',
      description: 'Comprehensive healthcare analytics dashboard for patient data visualization and medical records management.',
      technologies: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Dashboard',
      icon: <Database className="w-6 h-6" />,
    },
    {
      title: 'Social Media App',
      description: 'Mobile-first social networking application with real-time messaging, content sharing, and engagement features.',
      technologies: ['React Native', 'Firebase', 'Node.js', 'MongoDB', 'Redux', 'WebSocket'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Mobile App',
      icon: <Smartphone className="w-6 h-6" />,
    },
    {
      title: 'Portfolio Website Builder',
      description: 'Drag-and-drop website builder allowing users to create stunning portfolio websites with customizable templates.',
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AWS', 'Cloudinary'],
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=600&fit=crop',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Web App',
      icon: <Globe className="w-6 h-6" />,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Some of my recent work that showcases my skills
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                  {project.category}
                </div>

                {/* Links Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full hover:bg-primary-600 hover:text-white transition-colors"
                    title="View Live"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full hover:bg-primary-600 hover:text-white transition-colors"
                    title="View Code"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-primary-600">{project.icon}</div>
                  <h3 className="text-xl font-bold text-dark-900 dark:text-white">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-dark-600 dark:text-dark-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/princefavour"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
