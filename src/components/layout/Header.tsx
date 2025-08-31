'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { SearchIcon, MenuIcon, CloseIcon, ArrowRightIcon, MailIcon, PhoneIcon } from '../icons';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const topBarLinks = [
    { label: 'sales@hasmag.com', href: 'mailto:sales@hasmag.com', icon: MailIcon },
    { label: '080 – 23498509', href: 'tel:080-23498509', icon: PhoneIcon },
  ];

  const utilityLinks = [
    { label: 'Find A Location', href: '#locations' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const mainNavItems = [
    { label: 'Home', href: '#home' },
    { label: 'About us', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Distributor', href: '#distributor' },
    { label: 'Select Industry', href: '#industry' },
    { label: 'contact us', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Top Utility Bar */}
      <div className="bg-hasmag-black text-white py-2 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Left side - Brand links (Mobile: only email and phone) */}
            <div className="flex items-center space-x-4 md:space-x-6">
              {topBarLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    className="flex items-center space-x-1 md:space-x-2 text-white hover:text-hasmag-red transition-colors font-body"
                  >
                    <IconComponent size={16} color="currentColor" />
                    <span className="text-xs md:text-sm">{link.label}</span>
                    <ArrowRightIcon size={12} color="#d32f2f" className="hidden md:block" />
                  </a>
                );
              })}
            </div>

            {/* Right side - Utility links (Hidden on mobile) */}
            <div className="hidden md:flex items-center space-x-6">
              {/* Language Selector */}
              <div className="flex items-center space-x-2">
                <div className="w-6 h-4 bg-hasmag-red rounded-sm flex items-center justify-center">
                  <span className="text-white text-xs font-bold">EN</span>
                </div>
                <span className="text-white font-body">English</span>
              </div>

              {/* Utility Links */}
              {utilityLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-white hover:text-hasmag-red transition-colors font-body"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <Image
                  src="/img/hasmag-logo.png"
                  alt="Hasmag Logo"
                  width={160}
                  height={64}
                  priority
                  className="h-16 w-auto"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {mainNavItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-hasmag-black hover:text-hasmag-red font-heading font-medium transition-colors py-2 border-b-2 border-transparent hover:border-hasmag-red"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Search and Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Search Icon */}
              <button className="text-hasmag-black hover:text-hasmag-red transition-colors">
                <SearchIcon size={24} />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden text-hasmag-black hover:text-hasmag-red transition-colors"
              >
                {isMobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-4">
              {mainNavItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="block text-hasmag-black hover:text-hasmag-red font-heading font-medium py-2 transition-colors"
                  onClick={toggleMobileMenu}
                >
                  {item.label}
                </a>
              ))}
              
              {/* Mobile Utility Links */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                {topBarLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="block text-hasmag-gray hover:text-hasmag-red font-body py-1 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    {link.label}
                  </a>
                ))}
                {utilityLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="block text-hasmag-gray hover:text-hasmag-red font-body py-1 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};