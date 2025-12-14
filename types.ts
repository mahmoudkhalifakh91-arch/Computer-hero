export enum Category {
  INPUT = 'INPUT',
  OUTPUT = 'OUTPUT',
  PROCESSING_STORAGE = 'PROCESSING_STORAGE',
  NETWORKING = 'NETWORKING',
}

export interface ComputerPart {
  id: string;
  name: string;
  icon: string; // Lucide icon name or emoji for simplicity in this demo
  category: Category;
  description: string;
}

export interface GameState {
  score: number;
  level: number;
  itemsToSort: ComputerPart[];
  completedItems: ComputerPart[];
  isGameOver: boolean;
}