"use client"

import React from 'react';

interface CustomCheckboxProps {
  isChecked: boolean;
  onChange: () => void;
  width?: number;
  height?: number; 
  borderRadius?: number; 
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  isChecked,
  onChange,
  width = 17, 
  height = 17,
  borderRadius = 9999, 
}) => {
  
  const checkmarkSize = Math.min(width, height) * 0.65;

  return (
    <label>
      <input
        type="checkbox"
        className="hidden"
        checked={isChecked}
        onChange={onChange}
      />
      <div
        className={`cursor-pointer flex items-center justify-center transition-all duration-200 ${
          isChecked ? 'border-[1.5px] border-[#318497]' : 'border-[1.5px] border-transparent'
        }`}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderRadius: `${borderRadius}px`,
          backgroundColor: '#525252',
        }}
      >
        {isChecked && (
          <svg
            width={checkmarkSize}
            height={checkmarkSize}
            viewBox="0 0 11 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.6126 0.154306C10.8046 0.289167 10.9378 0.498847 10.9831 0.737227C11.0284 0.975607 10.9819 1.22316 10.8539 1.42544L5.05295 10.5923C4.9815 10.7050 4.88721 10.7997 4.77686 10.8694C4.66652 10.9392 4.54286 10.9822 4.41481 10.9956C4.28675 11.0089 4.15749 10.9921 4.03632 10.9465C3.91515 10.9008 3.8051 10.8275 3.7141 10.7316L0.233536 7.06489C0.0798345 6.89112 -0.00384181 6.66128 0.000135564 6.42379C0.00411294 6.18631 0.0954336 5.95972 0.254858 5.79177C0.414283 5.62382 0.629364 5.52761 0.85479 5.52342C1.08022 5.51923 1.29838 5.60739 1.46333 5.76931L4.19325 8.64526L9.40597 0.407312C9.53417 0.205246 9.73328 0.0650833 9.95955 0.0176393C10.1858 -0.0298048 10.4207 0.0193535 10.6126 0.154306Z"
              fill="#318497"
            />
          </svg>
        )}
      </div>
    </label>
  );
};

export default CustomCheckbox;