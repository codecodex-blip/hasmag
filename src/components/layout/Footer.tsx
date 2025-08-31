import React from 'react';
import Image from 'next/image';
import { FacebookIcon, TwitterIcon, LinkedInIcon, InstagramIcon, YouTubeIcon } from '../icons';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-hasmag-black text-white py-8 md:py-16">
      {/* World Map Background */}
      <div className="absolute inset-0 z-0 flex justify-center items-center">
        <div className="w-[400px] h-full relative">
          <Image
            src="/img/worldwide-global-map-outline-black-background.png"
            alt="World Map"
            fill
            className="object-contain opacity-[0.35]"
          />
        </div>
      </div>

      {/* Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 text-center lg:text-left">
          
          {/* About Hasmag Section */}
          <div className="flex flex-col items-center lg:items-start">
            {/* Logo */}
            <div className="mb-4 lg:mb-6">
              <Image
                src="/img/white.png"
                alt="Hasmag Logo"
                width={200}
                height={66}
                className="object-contain"
              />
            </div>
            
            <h3 className="text-lg lg:text-xl font-heading font-bold text-white mb-4 lg:mb-6">About Hasmag</h3>
            <ul className="space-y-2 lg:space-y-4 font-body">
              <li>
                <a href="/about" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  About
                </a>
              </li>
              <li>
                <a href="/our-story" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/products" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  Products
                </a>
              </li>
              <li>
                <a href="/distributor" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  Distributor
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Section */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-lg lg:text-xl font-heading font-bold text-white mb-4 lg:mb-6">Resources</h3>
            <ul className="space-y-2 lg:space-y-4 font-body">
              <li>
                <a href="/manuals" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200 flex items-center gap-2">
                  Manuals 
                  <span className="text-hasmag-red">↗</span>
                </a>
              </li>
              <li>
                <a href="/support" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  Technical Support
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/warranty" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  Warranty Information
                </a>
              </li>
              <li>
                <a href="/training" className="text-gray-300 hover:text-hasmag-red transition-colors duration-200">
                  Training Programs
                </a>
              </li>
            </ul>
          </div>

          {/* Connect With Hasmag Section */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-lg lg:text-xl font-heading font-bold text-white mb-4 lg:mb-6">Connect With Hasmag</h3>
            
            {/* Contact Information */}
            <div className="mb-4 lg:mb-8 font-body">
              <div className="mb-3 lg:mb-4">
                <h4 className="font-heading font-semibold text-white mb-2">Hasmag Equipments Pvt Ltd</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  # 55, 10 KM Stone, Magadi Main Road,<br />
                  Chikkagolirahatti Vishwaneedam Pst,<br />
                  Bengaluru - 560 091
                </p>
              </div>
              <div className="space-y-1 lg:space-y-2 text-sm">
                <p className="text-gray-300">
                  Mobile: <a href="tel:+919632623322" className="text-white hover:text-hasmag-red transition-colors">+91 96326 23322</a> / <a href="tel:+919986530001" className="text-white hover:text-hasmag-red transition-colors">+91 99865 30001</a>
                </p>
                <p className="text-gray-300">
                  Email: <a href="mailto:sales@hasmag.com" className="text-white hover:text-hasmag-red transition-colors">sales@hasmag.com</a>
                </p>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mb-4 lg:mb-8">
              <h4 className="font-heading font-semibold text-white mb-3 lg:mb-4">Follow Us</h4>
              <div className="flex justify-center lg:justify-start space-x-3 lg:space-x-4">
                <a 
                  href="https://facebook.com/hasmag" 
                  className="bg-white/10 hover:bg-hasmag-red p-2 lg:p-3 rounded-full transition-colors duration-200"
                  aria-label="Follow us on Facebook"
                >
                  <FacebookIcon size={18} className="lg:w-5 lg:h-5" />
                </a>
                <a 
                  href="https://twitter.com/hasmag" 
                  className="bg-white/10 hover:bg-hasmag-red p-2 lg:p-3 rounded-full transition-colors duration-200"
                  aria-label="Follow us on Twitter"
                >
                  <TwitterIcon size={18} className="lg:w-5 lg:h-5" />
                </a>
                <a 
                  href="https://linkedin.com/company/hasmag" 
                  className="bg-white/10 hover:bg-hasmag-red p-2 lg:p-3 rounded-full transition-colors duration-200"
                  aria-label="Connect on LinkedIn"
                >
                  <LinkedInIcon size={18} className="lg:w-5 lg:h-5" />
                </a>
                <a 
                  href="https://instagram.com/hasmag" 
                  className="bg-white/10 hover:bg-hasmag-red p-2 lg:p-3 rounded-full transition-colors duration-200"
                  aria-label="Follow us on Instagram"
                >
                  <InstagramIcon size={18} className="lg:w-5 lg:h-5" />
                </a>
                <a 
                  href="https://youtube.com/hasmag" 
                  className="bg-white/10 hover:bg-hasmag-red p-2 lg:p-3 rounded-full transition-colors duration-200"
                  aria-label="Subscribe to our YouTube channel"
                >
                  <YouTubeIcon size={18} className="lg:w-5 lg:h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-4 lg:pt-8 mt-6 lg:mt-12">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-3 lg:space-y-0">
            <div className="text-sm text-gray-400 font-body">
              Copyright © 2025 | hasmag.com
            </div>
            <div className="flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-6 text-sm font-body text-center lg:text-left">
              <a href="/privacy-policy" className="text-gray-400 hover:text-hasmag-red transition-colors duration-200 flex items-center justify-center lg:justify-start gap-1">
                Privacy Policy <span className="text-hasmag-red">↗</span>
              </a>
              <span className="hidden lg:inline text-gray-600">|</span>
              <a href="/terms-conditions" className="text-gray-400 hover:text-hasmag-red transition-colors duration-200">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};