import React from 'react';
import { ComputerPart } from '../types';
import * as Icons from 'lucide-react';

interface PartCardProps {
  part: ComputerPart;
  isSelected: boolean;
  onSelect: (part: ComputerPart) => void;
}

export const PartCard: React.FC<PartCardProps> = ({ part, isSelected, onSelect }) => {
  // Dynamic icon rendering
  const IconComponent = (Icons as any)[part.icon] || Icons.HelpCircle;

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', part.id);
    e.dataTransfer.effectAllowed = 'move';
    onSelect(part); // Select on drag start too
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onSelect(part)}
      className={`
        flex flex-col items-center justify-center 
        w-32 h-32 m-2 
        bg-white rounded-2xl shadow-md border-2 
        cursor-grab active:cursor-grabbing 
        transition-all duration-200
        ${isSelected ? 'border-indigo-600 ring-4 ring-indigo-200 scale-110 z-10' : 'border-gray-200 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-1'}
      `}
    >
      <div className="p-3 bg-indigo-50 rounded-full mb-2">
        <IconComponent className="w-8 h-8 text-indigo-600" />
      </div>
      <span className="text-sm font-bold text-center text-gray-800 leading-tight px-2">
        {part.name}
      </span>
    </div>
  );
};