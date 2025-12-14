import React from 'react';
import { Category } from '../types';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '../constants';
import { ArrowDownCircle, AlertCircle } from 'lucide-react';

interface CategoryBinProps {
  category: Category;
  onDrop: (category: Category) => void;
  isActive: boolean;
  isOver: boolean;
  isError?: boolean;
}

export const CategoryBin: React.FC<CategoryBinProps> = ({ category, onDrop, isActive, isOver, isError }) => {
  const baseClasses = "relative flex flex-col items-center justify-center p-6 rounded-2xl border-4 transition-all duration-200 h-48 cursor-pointer select-none";
  
  // Logic to determine visual style
  let styleClasses = "";

  if (isError) {
    // Error state: Red flash
    styleClasses = "bg-red-100 border-red-500 text-red-800 scale-105 shadow-lg ring-4 ring-red-200";
  } else {
    // Normal state styles based on category
    styleClasses = CATEGORY_COLORS[category];
    
    if (isActive) {
      styleClasses += " scale-105 shadow-xl ring-4 ring-offset-2 ring-yellow-400 border-yellow-500";
    } else if (isOver) {
      styleClasses += " scale-105 shadow-lg brightness-95";
    } else {
      styleClasses += " opacity-90 hover:opacity-100 hover:shadow-md";
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onDrop(category);
  };

  // Allow clicking to select
  const handleClick = () => {
    if (isActive || isError) { 
        onDrop(category);
    }
  };

  return (
    <div 
      className={`${baseClasses} ${styleClasses}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <h3 className="text-xl font-bold mb-2 text-center">{CATEGORY_LABELS[category]}</h3>
      
      {/* Active State Icon */}
      {isActive && !isError && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm rounded-xl animate-pulse">
           <ArrowDownCircle className="w-12 h-12 text-current" />
        </div>
      )}

      {/* Error State Icon */}
      {isError && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-100/50 backdrop-blur-sm rounded-xl animate-pulse">
           <AlertCircle className="w-12 h-12 text-red-600" />
        </div>
      )}

      {/* Default Instruction */}
      {!isActive && !isError && (
        <div className="mt-2 opacity-50 text-sm font-medium">
          اسحب العنصر هنا
        </div>
      )}
    </div>
  );
};