import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">💪</span>
              <span className="text-2xl font-bold">
                ZYM <span className="text-pink-500">FITNESS</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Transform Your Body, Elevate Your Life. Join us on your fitness journey today!
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-pink-500/20 rounded-full flex items-center justify-center hover:bg-pink-500 transition-all">
                <span>📘</span>
              </a>
              <a href="#" className="w-10 h-10 bg-pink-500/20 rounded-full flex items-center justify-center hover:bg-pink-500 transition-all">
                <span>📸</span>
              </a>
              <a href="#" className="w-10 h-10 bg-pink-500/20 rounded-full flex items-center justify-center hover:bg-pink-500 transition-all">
                <span>🐦</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick <span className="text-pink-500">Links</span></h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-pink-500 transition-all">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-pink-500 transition-all">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition-all">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-pink-500 transition-all">Gallery</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-pink-500 transition-all">Pricing</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our <span className="text-pink-500">Services</span></h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition-all">Weight Training</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition-all">Yoga Classes</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition-all">Personal Training</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition-all">Cardio Zone</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition-all">Boxing</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact <span className="text-pink-500">Us</span></h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <span>📍</span> 123 Fitness Street, Gym City
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <span>📞</span> +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <span>✉️</span> info@zymfitness.com
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <span>🕐</span> Open 24/7
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 ZYM Fitness. All rights reserved. Made with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;