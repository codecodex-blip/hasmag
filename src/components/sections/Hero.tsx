import React from 'react';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { ArrowRightIcon } from '../icons';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/hero-image.jpeg"
          alt="Industrial air compressor equipment"
          fill
          priority
          className="object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="max-w-4xl mx-auto lg:mx-0">
          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-heading !font-bold text-white mb-6 leading-tight">
            Powering Industries with{' '}
            <span className="text-hasmag-red !font-bold">Compressed Air Innovation</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 mb-8 font-body leading-relaxed max-w-3xl mx-auto lg:mx-0">
            Reliable air compressors engineered for efficiency, durability, and long-term performance.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" className="flex items-center gap-3 text-base sm:text-lg px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4">
              Learn More
              <ArrowRightIcon size={20} />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="flex items-center gap-3 text-base sm:text-lg px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 border-2 border-white text-white hover:bg-white hover:border-white hover:text-hasmag-black"
            >
              View Products
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-8 text-gray-300 font-body justify-center lg:justify-start">
            <div className="flex items-center gap-2 sm:gap-3 justify-center lg:justify-start">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-hasmag-red rounded-full"></div>
              <span className="text-sm sm:text-base leading-[1.2]" style={{ lineHeight: '1.2' }}>25+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 justify-center lg:justify-start">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-hasmag-red rounded-full"></div>
              <span className="text-sm sm:text-base leading-[1.2]" style={{ lineHeight: '1.2' }}>Industry Leading Technology</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 justify-center lg:justify-start">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-hasmag-red rounded-full"></div>
              <span className="text-sm sm:text-base leading-[1.2]" style={{ lineHeight: '1.2' }}>24/7 Support Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Geometric Design Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-hasmag-black/20 to-transparent z-5"></div>
    </section>
  );
};