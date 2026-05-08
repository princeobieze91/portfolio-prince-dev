'use client';

import Link from 'next/link';
import { Code2, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 dark:bg-dark-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Code2 className="w-8 h-8 text-primary-500" />
              <span className="text-xl font-bold font-display">Prince.dev</span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed">
              Building exceptional digital experiences through clean code and innovative solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certificates', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-dark-400 text-sm">
              <li>Full Stack Web Development</li>
              <li>Frontend Development</li>
              <li>Backend Development</li>
              <li>API Design & Development</li>
              <li>Database Design</li>
              <li>Code Review & Consulting</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dark-400 text-sm text-center md:text-left">
            © {currentYear} Prince Favour Obieze. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/prince-obieze-148aa9407"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
            >
              LinkedIn
            </a>
            <a
              href="https://xguardblog.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
            >
              Blog
            </a>
            <p className="text-dark-400 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
