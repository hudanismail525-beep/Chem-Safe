import React from 'react';
import { GhsCode } from '../types/chemical';

interface GHSPictogramProps {
  code: GhsCode;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  xs: 28,
  sm: 40,
  md: 68,
  lg: 96,
};

export const GHSPictogram: React.FC<GHSPictogramProps> = ({
  code,
  size = 'md',
  className = '',
}) => {
  const px = SIZE_MAP[size];

  if (code === 'Non-GHS') {
    return (
      <svg
        width={px}
        height={px}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        role="img"
        aria-label="Non-GHS: Tidak memiliki piktogram bahaya khusus"
      >
        <rect
          x="12"
          y="12"
          width="76"
          height="76"
          rx="14"
          fill="#F8FAFC"
          stroke="#475569"
          strokeWidth="5"
        />
        <path
          d="M42 26H58M45 26V41L31 66C29.5 68.7 31.4 72 34.5 72H65.5C68.6 72 70.5 68.7 69 66L55 41V26"
          stroke="#1E293B"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M36 58H64" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M44 64L48.5 68L57 59.5"
          stroke="#0F766E"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      role="img"
      aria-label={`Simbol bahaya ${code}`}
    >
      {/* Official GHS White Diamond with Thick Red Border */}
      <polygon
        points="50,6 94,50 50,94 6,50"
        fill="#FFFFFF"
        stroke="#DC2626"
        strokeWidth="7"
        strokeLinejoin="miter"
      />

      {code === 'GHS01' && (
        <g fill="#111827" stroke="#111827" strokeLinecap="round" strokeLinejoin="round">
          {/* Exploding bomb core & shrapnel rays */}
          <circle cx="44" cy="57" r="9" />
          <path d="M44 48 L44 31" strokeWidth="2.5" />
          <path d="M44 57 L68 35" strokeWidth="2.5" />
          <path d="M44 57 L74 53" strokeWidth="2.5" />
          <path d="M44 57 L66 71" strokeWidth="2.5" />
          <path d="M44 57 L26 40" strokeWidth="2.5" />
          <path d="M44 57 L22 61" strokeWidth="2.5" />
          <path d="M44 57 L34 75" strokeWidth="2.5" />
          {/* Flying fragments */}
          <polygon points="56,28 61,25 59,31" />
          <polygon points="71,41 76,40 73,46" />
          <polygon points="69,62 75,65 68,67" />
          <polygon points="27,30 33,31 30,36" />
          <polygon points="21,49 26,47 25,53" />
        </g>
      )}

      {code === 'GHS02' && (
        <g fill="#111827">
          {/* Base line */}
          <rect x="29" y="70" width="42" height="3.5" rx="1" />
          {/* Official flame silhouette */}
          <path d="M51 22C51 22 61 33 61 44C61 47.5 59.5 50.5 58 52.5C60.5 50 63.5 46.5 64 41C68.5 46.5 70 54.5 67 61C64.5 66 58.5 69 50 69C41.5 69 35 65.5 33 58.5C31 51.5 34.5 44 38.5 40C38 44 39.5 47 41.5 48.5C40 42 43 32 51 22Z" />
          <path
            d="M50 48C53 52 54.5 56 53 60C52 63 48.5 64.5 46.5 62.5C44.5 60.5 45.5 55.5 50 48Z"
            fill="#FFFFFF"
          />
        </g>
      )}

      {code === 'GHS03' && (
        <g fill="#111827">
          {/* Base line */}
          <rect x="29" y="71" width="42" height="3.5" rx="1" />
          {/* Circle (O) at center-bottom */}
          <circle cx="50" cy="59" r="9.5" fill="none" stroke="#111827" strokeWidth="4.2" />
          {/* Flame radiating from top of circle */}
          <path d="M50 20C50 20 57 27 57 35C57 38 55.5 40.5 54 42C56.5 40.5 59 37.5 60 33.5C64 38 65 44.5 62 49.5C60.5 51.8 58 53 56.5 53.5C57.5 50 55 46 50 46C45 46 42.5 50 43.5 53.5C41.5 52.5 39 50.5 38 47.5C36.5 42.5 39 36.5 42.5 33.5C42 36.5 43.5 39 45 40.5C43.5 35.5 45 27.5 50 20Z" />
        </g>
      )}

      {code === 'GHS05' && (
        <g fill="#111827" stroke="#111827" strokeLinecap="round" strokeLinejoin="round">
          {/* Left tilted test tube */}
          <path d="M27 32L41 25L45 32L31 39Z" fill="none" strokeWidth="2.8" />
          {/* Right tilted test tube */}
          <path d="M73 32L59 25L55 32L69 39Z" fill="none" strokeWidth="2.8" />
          {/* Liquid drops */}
          <path d="M36 42C36 44.5 34.5 46.5 33.5 47.5C32.5 46.5 31 44.5 31 42C31 40.5 33.5 39 33.5 39C33.5 39 36 40.5 36 42Z" />
          <path d="M67 42C67 44.5 65.5 46.5 64.5 47.5C63.5 46.5 62 44.5 62 42C62 40.5 64.5 39 64.5 39C64.5 39 67 40.5 67 42Z" />
          {/* Corroded metal bar on left */}
          <path d="M23 58H43V65H23Z" />
          <path d="M30 58L33 61L36 58" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="1" />
          {/* Corroded hand on right */}
          <path d="M54 57C54 54.5 56 53 58.5 53H70C72 53 73.5 54.5 73.5 56.5V62C73.5 64 72 65.5 70 65.5H57C55 65.5 54 64 54 62V57Z" />
          <path d="M61 53L63.5 57L66 53" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="1" />
        </g>
      )}

      {code === 'GHS06' && (
        <g fill="#111827">
          {/* Crossbones */}
          <path
            d="M31 67L69 49M31 49L69 67"
            stroke="#111827"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="30" cy="48" r="3" />
          <circle cx="30" cy="68" r="3" />
          <circle cx="70" cy="48" r="3" />
          <circle cx="70" cy="68" r="3" />
          {/* Skull */}
          <path d="M50 25C41 25 35 31 35 39C35 44 37.5 48 41 50.5V56.5C41 57.5 42 58.5 43 58.5H57C58 58.5 59 57.5 59 56.5V50.5C62.5 48 65 44 65 39C65 31 59 25 50 25Z" />
          {/* Eye sockets & nose */}
          <circle cx="43.5" cy="40" r="3.8" fill="#FFFFFF" />
          <circle cx="56.5" cy="40" r="3.8" fill="#FFFFFF" />
          <polygon points="50,44 47.5,49 52.5,49" fill="#FFFFFF" />
          {/* Teeth lines */}
          <rect x="45.5" y="53" width="1.6" height="5" fill="#FFFFFF" />
          <rect x="49.2" y="53" width="1.6" height="5" fill="#FFFFFF" />
          <rect x="52.9" y="53" width="1.6" height="5" fill="#FFFFFF" />
        </g>
      )}

      {code === 'GHS07' && (
        <g fill="#111827">
          <path d="M45 25H55L53 56H47L45 25Z" />
          <circle cx="50" cy="68" r="5.5" />
        </g>
      )}

      {code === 'GHS08' && (
        <g fill="#111827">
          {/* Head */}
          <circle cx="50" cy="31" r="7.5" />
          {/* Upper torso & shoulders */}
          <path d="M32 69L35 46C35.8 42.2 39 39.5 43 39.5H57C61 39.5 64.2 42.2 65 46L68 69H32Z" />
          {/* White chronic starburst on chest */}
          <polygon
            points="50,41 52.2,49 60,45 54,51.5 62,55 53.5,56.5 56,64.5 50,58.5 44,64.5 46.5,56.5 38,55 46,51.5 40,45 47.8,49"
            fill="#FFFFFF"
          />
        </g>
      )}

      {code === 'GHS09' && (
        <g fill="#111827" stroke="#111827" strokeLinecap="round" strokeLinejoin="round">
          {/* Dead tree on left */}
          <path d="M36 62V36" strokeWidth="3.2" />
          <path d="M36 49L28 41M36 45L44 37M36 40L31 31M36 38L41 29" strokeWidth="2.4" />
          {/* Horizon / ground & water */}
          <path d="M22 62H78" strokeWidth="2.5" />
          <path d="M46 66C51 64 56 64 61 66C66 68 71 68 76 66" fill="none" strokeWidth="2" />
          {/* Dead fish upside down on right */}
          <path d="M52 57C56 52 64 52 68 56C70 58 73 57 75 54V61C73 59 70 58 68 59C64 62 56 62 52 57Z" />
          <circle cx="57" cy="57" r="1.2" fill="#FFFFFF" stroke="none" />
        </g>
      )}
    </svg>
  );
};
