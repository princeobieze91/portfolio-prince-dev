'use client';

import { motion } from 'framer-motion';
import { Briefcase, Code, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Remote Developer & Admin Support',
      company: 'Servexa Limited',
      period: '2025 - Present',
      description: 'Providing remote development and administrative support for UK facilities management operations. Managing technical infrastructure and supporting business operations.',
      type: 'work',
      technologies: ['Full Stack', 'Admin Support', 'Remote'],
    },
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      period: '2023 - Present',
      description: 'Leading development of scalable web applications using React, Node.js, and AWS. Mentoring junior developers and implementing best practices.',
      type: 'work',
      technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    },
    {
      role: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      period: '2021 - 2023',
      description: 'Developed and maintained multiple client projects using modern web technologies. Collaborated with design team to deliver exceptional user experiences.',
      type: 'work',
      technologies: ['Next.js', 'TypeScript', 'MongoDB', 'GraphQL'],
    },
    {
      role: 'Frontend Developer',
      company: 'Creative Agency',
      period: '2020 - 2021',
      description: 'Built responsive and interactive user interfaces for various client websites. Focused on performance optimization and accessibility.',
      type: 'work',
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Figma'],
    },
    {
      role: 'Freelance Developer',
      company: 'Self-Employed',
      period: '2019 - 2020',
      description: 'Worked with clients across different industries to build custom web solutions. Managed projects from conception to deployment.',
      type: 'freelance',
      technologies: ['JavaScript', 'PHP', 'MySQL', 'WordPress'],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-white to-dark-50 dark:from-dark-900 dark:to-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            My professional journey and career highlights
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-primary-200 dark:bg-primary-800" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-dark-900 shadow-lg z-10 mt-6" />

                {/* Content */}
                <div className={`flex-1 ml-8 md:ml-0 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} pl-8 md:pl-0`}>
                  <div className="card p-6">
                    <div className="flex items-center gap-3 mb-3 md:justify-start">
                      {exp.type === 'work' ? (
                        <Briefcase className="w-6 h-6 text-primary-600" />
                      ) : exp.type === 'freelance' ? (
                        <Code className="w-6 h-6 text-primary-600" />
                      ) : (
                        <Award className="w-6 h-6 text-primary-600" />
                      )}
                      <span className="text-primary-600 font-semibold text-sm">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-dark-600 dark:text-dark-400 font-medium mb-3">
                      {exp.company}
                    </p>

                    <p className="text-dark-600 dark:text-dark-400 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty Space for Opposite Side */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
