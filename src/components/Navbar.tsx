/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Menu, X, Instagram, Youtube, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onOpenBooking: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({ onOpenBooking, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'SERVICES', href: '#servicios' },
    { label: 'LIBRARY', href: '#libreria' },
    { label: 'ABOUT', href: '#sobre-mi' },
    { label: 'CONTACT', href: '#contacto' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-[#2d2d2d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="flex flex-col">
            <span className="font-bebas text-2xl tracking-wider text-white uppercase leading-none">SU RUZ</span>
            <div className="flex items-center space-x-1.5 mt-0.5">
              <span className="text-[7.5px] font-bold text-gray-400 font-inter tracking-widest leading-none">Fulltraining</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation links */}
        <nav className="hidden md:flex items-center space-x-8 font-inter text-xs font-bold tracking-widest">
          {navLinks.map((link) => (
            <button
              id={`nav-link-${link.label.toLowerCase()}`}
              key={link.label}
              onClick={() => handleLinkClick(link.href)}
              className="text-gray-400 hover:text-white transition-colors py-2 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Button & Social Links */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-4 border-r border-[#2d2d2d] pr-6">
            <a
              id="header-instagram-link"
              href="https://www.instagram.com/suruzfulltraining"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#E1306C] transition-colors p-1"
              aria-label="Instagram @suruzfulltraining"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              id="header-youtube-link"
              href="https://www.youtube.com/@suruzfulltraining"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#FF0000] transition-colors p-1"
              aria-label="YouTube @suruzfulltraining"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <button
              id="theme-toggle-desktop"
              onClick={onToggleTheme}
              className="text-gray-400 hover:text-brand-yellow transition-colors p-1 ml-1 cursor-pointer flex items-center justify-center"
              aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-brand-yellow" />}
            </button>
          </div>
          
          <button
            id="nav-book-now"
            onClick={onOpenBooking}
            className="bg-brand-red text-white font-bebas text-sm font-bold tracking-wider px-6 py-2.5 rounded-sm hover:bg-red-700 transition-colors cursor-pointer uppercase"
          >
            Contacto
          </button>
        </div>

        {/* Mobile menu triggers */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            id="theme-toggle-mobile"
            onClick={onToggleTheme}
            className="text-gray-400 hover:text-brand-yellow transition-colors p-2 cursor-pointer flex items-center justify-center"
            aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
          >
            {theme === 'light' ? <Moon className="w-5.5 h-5.5" /> : <Sun className="w-5.5 h-5.5 text-brand-yellow" />}
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-400 hover:text-white rounded-sm focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="md:hidden border-t border-[#2d2d2d] bg-[#0c0c0c] px-4 py-6 space-y-6">
          <div className="flex flex-col space-y-4 font-inter text-sm font-bold tracking-widest">
            {navLinks.map((link) => (
              <button
                id={`mobile-nav-${link.label.toLowerCase()}`}
                key={link.label}
                onClick={() => handleLinkClick(link.href)}
                className="text-gray-400 hover:text-white transition-colors text-left py-2"
              >
                {link.label}
              </button>
            ))}
            <button
              id="mobile-nav-book-now"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-brand-red text-white font-bebas text-base font-bold tracking-wider py-3 rounded-sm hover:bg-red-700 transition-colors text-center uppercase"
            >
                Contacto
            </button>
          </div>

          {/* Social media links for mobile */}
          <div className="flex items-center justify-center space-x-6 pt-4 border-t border-[#2d2d2d]">
            <a
              id="mobile-instagram-link"
              href="https://www.instagram.com/suruzfulltraining"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#E1306C] transition-colors flex items-center space-x-2"
            >
              <Instagram className="w-5 h-5" />
              <span className="text-xs font-inter font-medium text-gray-400">@suruzfulltraining</span>
            </a>
            <a
              id="mobile-youtube-link"
              href="https://www.youtube.com/@suruzfulltraining"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#FF0000] transition-colors flex items-center space-x-2"
            >
              <Youtube className="w-5 h-5" />
              <span className="text-xs font-inter font-medium text-gray-400">YouTube</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
