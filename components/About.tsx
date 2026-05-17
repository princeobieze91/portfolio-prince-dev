'use client';

import { motion } from 'framer-motion';
import { User, Code, Heart, Lightbulb } from 'lucide-react';
import { useEffect } from 'react';

const About = () => {
  useEffect(() => {
    // Load LinkedIn badge script
    const script = document.createElement('script');
    script.src = 'https://platform.linkedin.com/badges/js/profile.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);
  const features = [
    {
      icon: <User className="w-8 h-8" />,
      title: 'Passionate Developer',
      description: 'Dedicated to writing clean, efficient, and maintainable code that solves real-world problems.',
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Full Stack Expertise',
      description: 'Proficient in both frontend and backend technologies to build complete, scalable applications.',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Detail Oriented',
      description: 'Focused on creating polished user experiences with attention to every detail.',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Continuous Learner',
      description: 'Always exploring new technologies and best practices to stay current in the ever-evolving tech landscape.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Get to know more about who I am and what I do
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold font-display text-dark-900 dark:text-white mb-6">
              A passionate developer crafting digital experiences
            </h3>
            <p className="text-dark-600 dark:text-dark-400 mb-6 leading-relaxed">
              I'm Prince Favour Obieze, a Full Stack Web Developer and Software Developer with a passion for 
              building exceptional digital experiences. My journey in software development has equipped me 
              with a diverse skill set spanning modern web technologies and software architecture.
            </p>
            <p className="text-dark-600 dark:text-dark-400 mb-8 leading-relaxed">
              I specialize in creating scalable, user-friendly applications that not only meet business requirements 
              but also provide delightful user experiences. Whether it's building responsive frontends or robust 
              backend systems, I approach every project with dedication and attention to detail.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="text-4xl font-bold text-primary-600 mb-2">3+</h4>
                <p className="text-dark-600 dark:text-dark-400">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-primary-600 mb-2">20+</h4>
                <p className="text-dark-600 dark:text-dark-400">Projects Completed</p>
              </div>
            </div>

            {/* LinkedIn Badge */}
            <div className="flex justify-center md:justify-start">
              <div 
                className="badge-base LI-profile-badge" 
                data-locale="en_US" 
                data-size="large" 
                data-theme="dark" 
                data-type="HORIZONTAL" 
                data-vanity="prince-obieze-148aa9407" 
                data-version="v1"
              >
                <a 
                  className="badge-base__link LI-simple-link" 
                  href="https://ng.linkedin.com/in/prince-obieze-148aa9407?trk=profile-badge"
                >
                  Prince obieze
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6"
              >
                <div className="text-primary-600 mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold text-dark-900 dark:text-white mb-2">
                  {feature.title}
                </h4>
                <p className="text-dark-600 dark:text-dark-400 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
