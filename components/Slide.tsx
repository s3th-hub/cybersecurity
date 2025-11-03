
import React from 'react';
import { type SlideData, type SlidePoint, type PolicySection } from '../types';

interface SlideProps {
  slideData: SlideData;
}

const Slide: React.FC<SlideProps> = ({ slideData }) => {
  const renderPoint = (point: string | SlidePoint, index: number) => {
    if (typeof point === 'string') {
      return <li key={index} className="break-words">{point}</li>;
    }
    return (
      <li key={index} className="break-words">
        <span className="font-semibold text-indigo-900">{point.heading}:</span> {point.description}
      </li>
    );
  };

  const renderPolicySection = (section: PolicySection, index: number) => (
    <div key={index} className="mb-4">
      <h4 className="text-xl font-semibold text-gray-800 mb-2">{section.title}</h4>
      {section.points.length > 0 && (
         <ul className="list-disc list-inside space-y-1 pl-4">
            {section.points.map((point, pIndex) => (
            <li key={pIndex} className="break-words">{point}</li>
            ))}
        </ul>
      )}
    </div>
  );
  
  const baseSlideClasses = "bg-white text-gray-900 p-8 md:p-12 lg:p-16 w-full h-full flex flex-col items-start justify-center text-left relative overflow-y-auto";

  switch (slideData.type) {
    case 'title':
      return (
        <div className={`${baseSlideClasses} items-center text-center`}>
          <h1 className="text-4xl md:text-5xl font-bold text-indigo-700">{slideData.title}</h1>
          {slideData.subtitle && <p className="mt-4 text-xl md:text-2xl text-gray-600 max-w-3xl">{slideData.subtitle}</p>}
          <div className="absolute bottom-12 text-lg text-gray-500">
            {slideData.presenter && <p>{slideData.presenter}</p>}
            {slideData.date && <p>{slideData.date}</p>}
          </div>
        </div>
      );
    
    case 'conclusion':
       return (
        <div className={`${baseSlideClasses} items-center text-center`}>
            <h1 className="text-4xl md:text-5xl font-bold text-indigo-700">{slideData.title}</h1>
            {slideData.points && (
                <div className="text-left max-w-4xl w-full mt-8 space-y-4 text-lg">
                    <ul className="list-none space-y-3">
                        {slideData.points.map(renderPoint)}
                    </ul>
                </div>
            )}
            {slideData.subtitle && <p className="mt-8 text-2xl font-semibold text-gray-700">{slideData.subtitle}</p>}
            {slideData.conclusion && <p className="mt-4 text-xl text-gray-600">{slideData.conclusion}</p>}
        </div>
       );

    case 'policy':
    case 'overview':
    case 'content':
    default:
      return (
        <div className={baseSlideClasses}>
          <div className="w-full h-full max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-indigo-800 mb-6">{slideData.title}</h2>
            {slideData.intro && <p className="text-lg text-gray-700 mb-6">{slideData.intro}</p>}
            
            {slideData.points && (
              <ul className="list-disc list-inside space-y-3 text-lg text-gray-800 pl-4">
                {slideData.points.map(renderPoint)}
              </ul>
            )}

            {slideData.policySections && (
                <div className="space-y-4 text-lg">
                    {slideData.policySections.map(renderPolicySection)}
                </div>
            )}
          </div>
        </div>
      );
  }
};

export default Slide;
