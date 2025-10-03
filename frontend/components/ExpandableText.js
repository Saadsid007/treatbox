'use client';

import { useState, useRef } from 'react';

const ExpandableText = ({ text, maxLength = 200 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef(null);

  if (!text || text.length <= maxLength) {
    return <p className="mt-4 text-gray-600 leading-relaxed whitespace-pre-line">{text}</p>;
  }

  return (
    <div className="mt-4">
      <div
        ref={contentRef}
        className="relative overflow-hidden transition-all duration-700 ease-in-out"
        style={{
          maxHeight: isExpanded ? `${contentRef.current?.scrollHeight}px` : '6rem', // approx 4 lines
        }}
      >
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">{text}</p>
        {/* Fade-out effect for collapsed text */}
        {!isExpanded && (
          <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        )}
      </div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-2 text-green-600 hover:text-green-800 font-semibold text-sm transition-colors"
      >
        {isExpanded ? 'Read Less' : 'Read More'}
      </button>
    </div>
  );
};

export default ExpandableText;