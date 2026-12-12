import React from 'react';

interface FolkCornerProps {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}

const ROTATION_MAP: Record<FolkCornerProps['position'], string> = {
  tl: '',
  tr: '-scale-x-100',
  bl: '-scale-y-100',
  br: '-scale-x-100 -scale-y-100',
};

/** Subtle folk floral corner flourish in warm vermilion, ochre & sage */
export const FolkCorner: React.FC<FolkCornerProps> = ({ position, className = '' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={`w-6 h-6 sm:w-7 sm:h-7 pointer-events-none select-none ${ROTATION_MAP[position]} ${className}`}
  >
    <path
      d="M4 34C4 18 14 6 34 4"
      stroke="#C98E4B"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.72"
    />
    <path d="M8 22C4 19 4 14 8 12C11 15 11 19 8 22Z" fill="#5D7355" opacity="0.8" />
    <path d="M22 8C19 4 14 4 12 8C15 11 19 11 22 8Z" fill="#5D7355" opacity="0.8" />
    <circle cx="9.5" cy="9.5" r="3.2" fill="#B83B28" opacity="0.88" />
    <circle cx="9.5" cy="9.5" r="1.2" fill="#F2C166" />
    <circle cx="29" cy="6.5" r="1.7" fill="#D69635" opacity="0.85" />
    <circle cx="6.5" cy="29" r="1.7" fill="#D69635" opacity="0.85" />
    <circle cx="16.5" cy="14" r="1.3" fill="#B83B28" opacity="0.65" />
  </svg>
);

/** Delicate horizontal folk botanical rule for storybook section rhythm */
export const FolkDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C98E4B]/70 to-[#C98E4B]" />
    <svg viewBox="0 0 48 14" fill="none" className="w-11 h-3.5 shrink-0">
      <path d="M12 7C14 4 18 4 20 7C18 10 14 10 12 7Z" fill="#5D7355" opacity="0.82" />
      <path d="M36 7C34 4 30 4 28 7C30 10 34 10 36 7Z" fill="#5D7355" opacity="0.82" />
      <path d="M24 2L28 7L24 12L20 7L24 2Z" fill="#B83B28" />
      <circle cx="24" cy="7" r="1.6" fill="#F4C96B" />
      <circle cx="6" cy="7" r="1.8" fill="#D69635" />
      <circle cx="42" cy="7" r="1.8" fill="#D69635" />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C98E4B]/70 to-[#C98E4B]" />
  </div>
);
