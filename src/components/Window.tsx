import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { X, Minus, Square } from 'lucide-react';
import { DragControls } from 'motion/react';

interface WindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  icon?: React.ReactNode;
  isMaximized?: boolean;
  dragControls?: DragControls;
  onPointerDown?: (e: React.PointerEvent) => void;
}

export const Window: React.FC<WindowProps> = ({ 
  title, 
  children, 
  className, 
  onClose, 
  onMinimize, 
  onMaximize,
  icon,
  isMaximized,
  dragControls,
  onPointerDown
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      onPointerDown={onPointerDown}
      className={cn(
        "glass overflow-hidden flex flex-col window-shadow border border-white/10 animate-fade-in transition-all duration-300",
        isMaximized ? "rounded-none" : "rounded-xl",
        className
      )}
    >
      {/* Title Bar */}
      <div 
        className={cn(
          "h-10 bg-white/5 flex items-center px-4 gap-4 select-none border-b border-white/5 group/title",
          !isMaximized && "cursor-default"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={(e) => {
          if (dragControls && !isMaximized) {
            dragControls.start(e);
          }
        }}
      >
        <div className="flex gap-2">
          {/* Close */}
          <button 
            onClick={onClose}
            className="traffic-light bg-[#FF5F56] border border-black/10 flex items-center justify-center group/btn"
          >
            <X size={8} className={cn("text-black/60 transition-opacity", isHovered ? "opacity-100" : "opacity-0")} strokeWidth={4} />
          </button>
          
          {/* Minimize */}
          <button 
            onClick={onMinimize}
            className="traffic-light bg-[#FFBD2E] border border-black/10 flex items-center justify-center group/btn"
          >
            <Minus size={8} className={cn("text-black/60 transition-opacity", isHovered ? "opacity-100" : "opacity-0")} strokeWidth={4} />
          </button>
          
          {/* Maximize */}
          <button 
            onClick={onMaximize}
            className="traffic-light bg-[#27C93F] border border-black/10 flex items-center justify-center group/btn"
          >
            <Square size={6} className={cn("text-black/60 transition-opacity", isHovered ? "opacity-100" : "opacity-0")} strokeWidth={4} />
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2">
          {icon && <span className="opacity-60">{icon}</span>}
          <span className="text-[13px] font-medium text-white/80">{title}</span>
        </div>
        <div className="w-16" /> {/* Spacer for balance */}
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
};
