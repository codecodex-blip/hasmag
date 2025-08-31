'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons';

interface Product {
  id: number;
  title: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    title: 'Boom Lifts',
    image: '/img/item-1.png',
  },
  {
    id: 2,
    title: 'Scissor Lifts', 
    image: '/img/item-2.png',
  },
  {
    id: 3,
    title: 'Telehandlers',
    image: '/img/item-3.png',
  },
  {
    id: 4,
    title: 'Low Level Access',
    image: '/img/item-4.png',
  },
];

export const ProductSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  
  // Create extended array for smooth infinite loop
  const extendedProducts = [...products, ...products, ...products];
  const totalSlides = extendedProducts.length;

  // Update items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1); // Mobile: 1 item
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2); // Tablet: 2 items
      } else {
        setItemsPerView(4); // Desktop: 4 items
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + 1;
      // Reset to beginning for infinite loop
      return nextIndex >= products.length ? 0 : nextIndex;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const prevIndexResult = prevIndex - 1;
      // Reset to end for infinite loop
      return prevIndexResult < 0 ? products.length - 1 : prevIndexResult;
    });
  };

  return (
    <section className="py-16 bg-gradient-to-b from-hasmag-black from-60% to-white to-40%">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full p-3 transition-all duration-300 hover:scale-110 border border-white/20 hover:border-white/40"
        >
          <ChevronLeftIcon size={24} />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full p-3 transition-all duration-300 hover:scale-110 border border-white/20 hover:border-white/40"
        >
          <ChevronRightIcon size={24} />
        </button>

        {/* Sliding Container */}
        <div className="overflow-hidden">
          <motion.div 
            className="flex"
            animate={{ 
              x: `-${currentIndex * (100 / itemsPerView)}%`
            }}
            transition={{ 
              duration: 0.6, 
              ease: "easeInOut" 
            }}
          >
            {extendedProducts.map((product, index) => (
              <div
                key={`${product.id}-${Math.floor(index / products.length)}`}
                className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 px-4"
              >
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                >
                  {/* Product Title */}
                  <h3 className="text-lg md:text-xl font-heading font-bold text-white mb-4">
                    {product.title}
                  </h3>
                  
                  {/* Underline */}
                  <div className="w-1/2 h-0.5 bg-white mb-6 md:mb-8 mx-auto"></div>
                  
                  {/* Product Image */}
                  <div className="relative h-48 md:h-64 mb-6 md:mb-8">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mt-12 space-x-2">
          {products.map((_, index) => (
            <div
              key={index}
              className={`h-2 transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-40 bg-hasmag-red' 
                  : 'w-8 bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};