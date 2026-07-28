import React, { useState } from 'react';

export const Disclosure: React.FC<{ buttonText: string; children: React.ReactNode }> = ({ buttonText, children }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-4 py-3 bg-gray-50 font-medium flex justify-between items-center"
      >
        <span>{buttonText}</span>
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>
      {isOpen && <div className="p-4 bg-white border-t border-gray-200">{children}</div>}
    </div>
  );
};