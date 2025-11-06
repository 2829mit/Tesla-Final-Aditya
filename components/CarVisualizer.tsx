import React, { useState } from 'react';
import type { PaintOption, WheelOption } from '../types';

interface CarVisualizerProps {
  paint: PaintOption;
  wheels: WheelOption;
}

// Mappings from our option IDs to the names used in the image asset URLs
const paintImageMap: Record<string, string> = {
  'stealth-grey': 'Stealth-Grey',
  'pearl-white': 'Pearl-White-Multi-Coat',
  'diamond-black': 'Solid-Black',
  'ultra-red': 'Ultra-Red',
};

const wheelImageMap: Record<string, string> = {
  'gemini': '19-Gemini-Wheels',
  'induction': '20-Induction-Wheels',
};

const CarVisualizer: React.FC<CarVisualizerProps> = ({ paint, wheels }) => {
  const [currentAngle, setCurrentAngle] = useState(1);
  const totalAngles = 7; // Updated to 7 as per the image

  const handlePrev = () => {
    setCurrentAngle(prev => (prev === 1 ? totalAngles : prev - 1));
  };

  const handleNext = () => {
    setCurrentAngle(prev => (prev === totalAngles ? 1 : prev + 1));
  };

  const paintName = paintImageMap[paint.id] || 'Stealth-Grey';
  const wheelName = wheelImageMap[wheels.id] || '19-Gemini-Wheels';
  
  // Construct the dynamic image URL from the new, more reliable asset source.
  const imageUrl = `https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-Y-${paintName}-${wheelName}-LHD-${currentAngle}.png`;
  const fallbackUrl = 'https://www.pngmart.com/files/22/Tesla-Model-Y-PNG-Isolated-File.png';

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-white">
      <img
        key={imageUrl} // Re-trigger animation on change using the new URL
        src={imageUrl}
        alt={`A ${paint.name} Model Y with ${wheels.name}`}
        className="object-contain w-full h-full p-8 animate-fade-in"
        // Add an onError handler as a fallback in case an image is missing
        onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackUrl;
        }}
      />
      
      {/* New Bottom Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-md py-2 px-4 space-x-6 z-10">
        <button
          onClick={handlePrev}
          className="text-gray-700 hover:text-gray-900 transition-colors"
          aria-label="Previous Image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <span className="text-gray-800 font-medium text-lg w-12 text-center select-none">{currentAngle} / {totalAngles}</span>

        <button
          onClick={handleNext}
          className="text-gray-700 hover:text-gray-900 transition-colors"
          aria-label="Next Image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CarVisualizer;