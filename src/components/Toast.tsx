import React from 'react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      id="toastMessage"
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#4A1E14]/95 text-[#FFF7E8] text-xs sm:text-sm font-bold px-4 py-2 rounded-full shadow-lg backdrop-blur-xs pointer-events-none border border-[#E6B055]/65 whitespace-nowrap"
    >
      {message}
    </div>
  );
};
