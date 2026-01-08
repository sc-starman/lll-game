"use client";

import { useEffect, useRef, useState } from "react";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(isOpen);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsSheetOpen(isOpen);
    
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
        handleClose();
      }
    };

    if (isSheetOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSheetOpen]);

  const handleClose = () => {
    setIsSheetOpen(false);
    setTimeout(() => {
      onClose();
    }, 300); // Match the transition duration
  };

  if (!isOpen && !isSheetOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black bg-opacity-50 transition-opacity duration-300"
         style={{ opacity: isSheetOpen ? 1 : 0, zIndex: 9999 }}>
      <div 
        ref={sheetRef}
        className="w-full max-w-md bg-[#0b1021] rounded-t-3xl shadow-xl transform transition-transform duration-300 ease-out"
        style={{ 
          transform: isSheetOpen ? 'translateY(0)' : 'translateY(100%)',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}
      >
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-12 h-1.5 bg-gray-500/30 rounded-full"></div>
        </div>
        
        {title && (
          <div className="px-6 py-4 border-b border-white/10">
            <h3 className="text-lg font-semibold text-white">{title}</h3>
          </div>
        )}
        
        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
}
