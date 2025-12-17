'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/customize', label: 'Customize' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
      ? 'opacity-95 bg-gray-100/80 backdrop-blur-md shadow-lg'
      : 'bg-gray-900/30 backdrop-blur-sm'
      }`}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br  items-center justify-center">

            </div>
            <span className={`text-2xl font-bold transition-colors duration-300 ${isScrolled ? 'gradient-text' : 'text-white'
              }`}> <img src="/logo.png" alt="" height={100} width={100} /></span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors duration-300 ${isScrolled
                  ? 'text-gray-700 hover:text-red-600'
                  : 'text-white hover:text-yellow-400'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* WhatsApp Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:96677 36777"
              className={`flex items-center space-x-2 transition-colors ${isScrolled
                ? 'text-gray-700 hover:text-red-600'
                : 'text-white hover:text-yellow-400'
                }`}
            >
              <FaPhone className="text-lg" />
              <span className="font-medium">96677 36777</span>
            </a>
            <a
              href="https://wa.me/9667736777"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center space-x-2"
            >
              <FaWhatsapp className="text-xl" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden text-2xl transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'
              }`}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 overflow-hidden"
            >
              <div className="flex flex-col space-y-4 pb-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-gray-700 hover:text-red-600 font-medium transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-red-50"
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="tel:96677 36777"
                  className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors px-4 py-2"
                >
                  <FaPhone className="text-lg" />
                  <span className="font-medium">96677 36777</span>
                </a>
                <a
                  href="https://wa.me/9667736777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center justify-center space-x-2 w-full"
                >
                  <FaWhatsapp className="text-xl" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
