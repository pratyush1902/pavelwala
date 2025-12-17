'use client';

import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">PB</span>
              </div>
              <span className="text-2xl font-bold">PaverWala</span>
            </div>
            <p className="text-gray-400 mb-4">
              Leading supplier of premium quality paver blocks for all your construction needs. Custom designs and colors available.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FaFacebook className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FaTwitter className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-red-600 transition-colors">Home</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-red-600 transition-colors">Products</Link></li>
              <li><Link href="/customize" className="text-gray-400 hover:text-red-600 transition-colors">Customize</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-red-600 transition-colors">Services</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-red-600 transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-red-600 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Products</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">Interlocking Paver Blocks</li>
              <li className="text-gray-400">Cobblestone Pavers</li>
              <li className="text-gray-400">Permeable Pavers</li>
              <li className="text-gray-400">Colored Pavers</li>
              <li className="text-gray-400">Custom Design Pavers</li>
              <li className="text-gray-400">Commercial Grade Blocks</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-red-600 mt-1" />
                <span className="text-gray-400">Bihta,Patna,Bihar</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-red-600" />
                <a href="tel:96677 36777" className="text-gray-400 hover:text-red-600 transition-colors">
                  96677 36777
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-red-600" />
                <a href="mailto:info@paverblock.com" className="text-gray-400 hover:text-red-600 transition-colors">
                  info@paverblock.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/9667736777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full transition-colors w-fit"
                >
                  <FaWhatsapp className="text-xl" />
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} PaverBlock Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
