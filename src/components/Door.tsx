// src/components/Door.tsx
import type { DoorProps } from "../types";

const Door = ({ number, message, isUnlocked, isOpened, onOpen }: DoorProps) => {
  const handleClick = (): void => {
    if (!isUnlocked || isOpened) return;
    onOpen(number, message);
  };

  // const getDoorClasses = (): string => {
  //   const baseClasses = `
  //     w-20 h-20 md:w-24 md:h-24
  //     rounded-xl
  //     shadow-lg
  //     flex items-center justify-center
  //     text-xl font-bold
  //     transition-all duration-300
  //     cursor-pointer
  //   `;

  //   if (isOpened) {
  //     return `${baseClasses} bg-white cursor-default`;
  //   }

  //   if (isUnlocked) {
  //     return `${baseClasses} bg-gradient-to-br from-pink-300 to-pink-200 hover:from-pink-200 hover:to-pink-100 hover:scale-105`;
  //   }

  //   return `${baseClasses} bg-gradient-to-br from-gray-300 to-gray-200 cursor-not-allowed opacity-70`;
  // };

  const getDoorClasses = (): string => {
    const baseClasses = `
      w-20 h-20 md:w-24 md:h-24 /* Makes the door a square, larger on medium screens+ */
      rounded-xl                /* Rounded corners for a softer, modern look */
      shadow-lg                 /* A large shadow to make it "pop" off the page */
      flex items-center justify-center /* Centers the number inside */
      text-xl font-bold         /* Makes the number large and bold */
      transition-all duration-300 /* Smooth animation for hover and click effects */
      cursor-pointer            /* Changes cursor to indicate it's clickable */
    `;

    if (isOpened) {
      // Style for an opened door (shows a heart)
      return `${baseClasses} bg-white cursor-default`; // White background, default cursor
    }

    if (isUnlocked) {
      // Style for an unlocked, closed door (pink and interactive)
      return `${baseClasses} bg-gradient-to-br from-pink-300 to-pink-200 hover:from-pink-200 hover:to-pink-100 hover:scale-105`;
      /* 
        bg-gradient-to-br: creates a gradient from top-left to bottom-right.
        from-pink-300 to-pink-200: the gradient colors.
        hover:...: when hovered, the gradient lightens and the door scales up 5%.
      */
    }

    // Style for a locked door (gray and non-interactive)
    return `${baseClasses} bg-gradient-to-br from-gray-300 to-gray-200 cursor-not-allowed opacity-70`;
    /*
      Gray gradient.
      cursor-not-allowed: shows the "not allowed" (🚫) cursor.
      opacity-70: makes it slightly transparent to appear disabled.
    */
  };
  return (
    <div className={getDoorClasses()} onClick={handleClick}>
      {isOpened ? "❤️" : number}
    </div>
  );
};

export default Door;
