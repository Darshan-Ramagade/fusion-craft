import React from 'react';
import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react'; // Optional: lucide-react icons

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-4">
          <p className="text-gray-600 text-lg">
            <span className="font-semibold text-gray-900">Fusion Craft Multimedia</span> – Your trusted partner for digital excellence.
          </p>

          <div className="flex justify-center gap-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 transition">
              <Facebook size={20} />
            </a>
            <a href="https://www.instagram.com/fusioncraft.multimedia?igsh=MTczandpMmRiNWgxaw==" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-500 transition">
              <Instagram size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700 transition">
              <Linkedin size={20} />
            </a>
            <a href="mailto:contact@fusioncraft.com" className="text-gray-500 hover:text-green-600 transition">
              <Mail size={20} />
            </a>
          </div>

          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Fusion Craft Multimedia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
