
import React, { useState, useEffect, useCallback } from 'react';
import { type SlideData } from '../types';
import Slide from './Slide';
import ArrowLeftIcon from './icons/ArrowLeftIcon';
import ArrowRightIcon from './icons/ArrowRightIcon';

interface PresentationProps {
  slides: SlideData[];
}

const Presentation: React.FC<PresentationProps> = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  }, [slides.length]);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNextSlide();
      } else if (event.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNextSlide, goToPrevSlide]);

  return (
    <div className="relative w-full h-full bg-black">
      <div className="w-full h-full">
        <Slide slideData={slides[currentSlide]} />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-4 bg-gray-900 bg-opacity-70 p-2 rounded-full z-10">
        <button
          onClick={goToPrevSlide}
          disabled={currentSlide === 0}
          className="p-2 rounded-full text-white disabled:text-gray-500 disabled:cursor-not-allowed hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          aria-label="Previous Slide"
        >
          <ArrowLeftIcon />
        </button>
        <span className="text-white text-sm font-medium w-12 text-center">
          {currentSlide + 1} / {slides.length}
        </span>
        <button
          onClick={goToNextSlide}
          disabled={currentSlide === slides.length - 1}
          className="p-2 rounded-full text-white disabled:text-gray-500 disabled:cursor-not-allowed hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          aria-label="Next Slide"
        >
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  );
};

export default Presentation;
