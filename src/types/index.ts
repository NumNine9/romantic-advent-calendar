// src/types/index.ts
export interface DoorData {
  number: number;
  message: string;
  isUnlocked: boolean;
  isOpened: boolean;
}

export interface DoorProps {
  number: number;
  message: string;
  isUnlocked: boolean;
  isOpened: boolean;
  onOpen: (number: number, message: string) => void;
}
