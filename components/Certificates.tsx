'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';

const Certificates = () => {
  useEffect(() => {
    // Load TestDome certificate stylesheet
    const stylesheet = "https://www.testdome.com/content/certificates/embed.css";
    const link = document.createElement("link");
    link.href = stylesheet;
    link.type = "text/css";
    link.rel = "stylesheet";
    link.media = "screen,print";
    document.getElementsByTagName("head")[0].appendChild(link);
  }, []);

  return (
    <section id="certificates" className="py-20 bg-gradient-to-b from-dark-50 to-white dark:from-dark-950 dark:to-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Professional certifications and credentials
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="https://www.testdome.com/certificates/2512674d9ded450e83f355d9004b2692" className="testdome-certificate-stamp silver">
              <span className="testdome-certificate-name">PRINCE FAVOUR OBI...</span>
              <span className="testdome-certificate-test-name">React</span>
              <span className="testdome-certificate-card-logo">TestDome<br/>Certificate</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <a href="https://www.testdome.com/certificates/7de0cc8004504c549e8e437d1e0eea48" className="testdome-certificate-stamp silver">
              <span className="testdome-certificate-name">PRINCE FAVOUR OBI...</span>
              <span className="testdome-certificate-test-name">Web Developer</span>
              <span className="testdome-certificate-card-logo">TestDome<br/>Certificate</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
