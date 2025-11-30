import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: [
      { label: 'PhD Positions', href: '/search?category=phd' },
      { label: 'Faculty Jobs', href: '/search?category=faculty' },
      { label: 'Conferences', href: '/search?category=conference' },
      { label: 'Scholarships', href: '/search?category=scholarship' },
      { label: 'Grants', href: '/search?category=grant' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
    resources: [
      { label: 'Blog', href: '/blog' },
      { label: 'FAQ', href: '/faq' },
      { label: 'API', href: '/api' },
      { label: 'For Universities', href: '/universities' },
    ],
  };

  return (
    <footer className="bg-surface-950 border-t border-surface-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-display font-bold text-xl text-white">
                Academic<span className="text-primary-400">Hub</span>
              </span>
            </Link>
            <p className="text-surface-400 text-sm leading-relaxed mb-4">
              Your gateway to academic opportunities worldwide. Discover PhD positions, faculty jobs, conferences, and scholarships all in one place.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-surface-800 text-surface-400 hover:text-primary-400 hover:bg-surface-700 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-surface-800 text-surface-400 hover:text-primary-400 hover:bg-surface-700 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-surface-800 text-surface-400 hover:text-primary-400 hover:bg-surface-700 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@academichub.com"
                className="p-2 rounded-lg bg-surface-800 text-surface-400 hover:text-primary-400 hover:bg-surface-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-surface-500">
            © {currentYear} AcademicHub. All rights reserved.
          </p>
          <p className="text-sm text-surface-500 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-error-500 fill-error-500" /> for researchers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}

