import React from 'react';

interface IconProps {
  type: 'cube' | 'system' | 'glitch' | 'contrast' | 'raw';
}

export const PrincipleIcon: React.FC<IconProps> = ({type}) => {
  switch (type) {
    case 'cube':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 group-hover:text-[#DFFF00] transition-colors duration-200" fill="none" stroke="currentColor" strokeWidth="1.25">
          <polygon points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5" />
          <polyline points="7,14.5 24,24 41,14.5" />
          <line x1="24" y1="24" x2="24" y2="43" />
          <line x1="24" y1="5" x2="24" y2="24" strokeDasharray="2 2" opacity="0.55" />
          <line x1="7" y1="33.5" x2="24" y2="24" strokeDasharray="2 2" opacity="0.55" />
          <line x1="41" y1="33.5" x2="24" y2="24" strokeDasharray="2 2" opacity="0.55" />
          <circle cx="24" cy="24" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'system':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 group-hover:text-[#DFFF00] transition-colors duration-200" fill="none" stroke="currentColor" strokeWidth="1.25">
          <rect x="7" y="7" width="34" height="34" />
          <rect x="13" y="13" width="22" height="22" />
          <rect x="19" y="19" width="10" height="10" />
          <line x1="24" y1="3" x2="24" y2="45" opacity="0.6" />
          <line x1="3" y1="24" x2="45" y2="24" opacity="0.6" />
          <circle cx="24" cy="24" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'glitch':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 group-hover:text-[#DFFF00] transition-colors duration-200" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M11 10H27C31.5 10 34 12.5 34 16.5C34 19.5 32 21.8 29 22.8C32.8 23.6 35.5 26.2 35.5 30C35.5 34.5 32 37.5 26.5 37.5H11V10Z" />
          <path d="M15 13H29C33.5 13 36 15.5 36 19.5C36 22.5 34 24.8 31 25.8C34.8 26.6 37.5 29.2 37.5 33C37.5 37.5 34 40.5 28.5 40.5H15V13Z" opacity="0.55" />
          <line x1="6" y1="20" x2="39" y2="20" strokeDasharray="3 2" />
          <line x1="8" y1="30" x2="42" y2="30" strokeDasharray="4 2" />
        </svg>
      );
    case 'contrast':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 group-hover:text-[#DFFF00] transition-colors duration-200" fill="none" stroke="currentColor" strokeWidth="1.25">
          <circle cx="24" cy="24" r="14" strokeDasharray="3 3" />
          <circle cx="24" cy="24" r="6" />
          <line x1="24" y1="4" x2="24" y2="16" />
          <line x1="24" y1="32" x2="24" y2="44" />
          <line x1="4" y1="24" x2="16" y2="24" />
          <line x1="32" y1="24" x2="44" y2="24" />
          <circle cx="24" cy="24" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'raw':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 group-hover:text-[#DFFF00] transition-colors duration-200" fill="none" stroke="currentColor" strokeWidth="1.25">
          <rect x="8" y="10" width="7" height="7" fill="currentColor" fillOpacity="0.25" />
          <rect x="17" y="14" width="7" height="7" />
          <rect x="26" y="19" width="7" height="7" fill="currentColor" fillOpacity="0.25" />
          <rect x="17" y="24" width="7" height="7" />
          <rect x="26" y="29" width="7" height="7" />
          <rect x="8" y="31" width="7" height="7" fill="currentColor" fillOpacity="0.25" />
          <rect x="35" y="24" width="6" height="6" />
          <line x1="15" y1="13.5" x2="17" y2="17.5" />
          <line x1="24" y1="17.5" x2="26" y2="22.5" />
        </svg>
      );
  }
};
