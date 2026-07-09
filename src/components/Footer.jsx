import React from 'react';
import { footerData } from '../data';
import { 
  FaTwitter, 
  FaLinkedinIn, 
  FaGithub, 
  FaYoutube 
} from 'react-icons/fa';

// Map icon names to React Icons components
const iconMap = {
  twitter: FaTwitter,
  linkedin: FaLinkedinIn,
  github: FaGithub,
  youtube: FaYoutube,
};

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Nexify
            </h3>
            <p className="text-gray-400">{footerData.company.description}</p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerData.links.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerData.links.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerData.links.resources.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 md:mb-0">
            {footerData.social.map((social) => {
              const IconComponent = iconMap[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300"
                  aria-label={social.name}
                >
                  <IconComponent size={22} />
                </a>
              );
            })}
          </div>
          <p className="text-sm text-gray-500">
            © {currentYear} Nexify. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;