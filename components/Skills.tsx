'use client';

import { motion } from 'framer-motion';
import { 
  Code2, 
  Database, 
  Globe, 
  Server, 
  Layout, 
  Terminal,
  Smartphone,
  Cloud
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend Development',
      icon: <Layout className="w-10 h-10" />,
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'Next.js', level: 90 },
        { name: 'TypeScript', level: 88 },
        { name: 'JavaScript (ES6+)', level: 92 },
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
      ],
    },
    {
      category: 'Backend Development',
      icon: <Server className="w-10 h-10" />,
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 88 },
        { name: 'Python', level: 85 },
        { name: 'RESTful APIs', level: 92 },
        { name: 'GraphQL', level: 80 },
        { name: 'Microservices', level: 78 },
      ],
    },
    {
      category: 'Database & Storage',
      icon: <Database className="w-10 h-10" />,
      skills: [
        { name: 'PostgreSQL', level: 88 },
        { name: 'MongoDB', level: 90 },
        { name: 'MySQL', level: 85 },
        { name: 'Redis', level: 82 },
        { name: 'Firebase', level: 88 },
        { name: 'Prisma', level: 85 },
      ],
    },
    {
      category: 'Tools & Technologies',
      icon: <Terminal className="w-10 h-10" />,
      skills: [
        { name: 'Git/GitHub', level: 92 },
        { name: 'Docker', level: 80 },
        { name: 'AWS', level: 78 },
        { name: 'CI/CD', level: 82 },
        { name: 'Linux', level: 85 },
        { name: 'Agile/Scrum', level: 88 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-white to-dark-50 dark:from-dark-900 dark:to-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="card p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-primary-600">{category.icon}</div>
                <h3 className="text-2xl font-bold text-dark-900 dark:text-white">
                  {category.category}
                </h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.05 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-dark-700 dark:text-dark-300">
                        {skill.name}
                      </span>
                      <span className="text-primary-600 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-dark-200 dark:bg-dark-700 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.05 + 0.3 }}
                        className="bg-gradient-to-r from-primary-600 to-primary-400 h-2.5 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 card p-8"
        >
          <h3 className="text-2xl font-bold text-dark-900 dark:text-white mb-6 text-center">
            Other Technologies & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Redux', 'Zustand', 'React Query', 'Apollo GraphQL',
              'Jest', 'Cypress', 'Webpack', 'Vite',
              'Figma', 'GitLab CI', 'Nginx', 'Kubernetes',
              'Stripe API', 'GraphQL', 'WebSocket', 'gRPC'
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg font-medium"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
