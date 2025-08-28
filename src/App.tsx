// src/App.tsx
import { useState, useEffect } from "react";
import Door from "./components/Door";
import { doorMessages, getStartDate } from "./data/messages";
import type { DoorData } from "./types";

function App() {
  const [openedDoors, setOpenedDoors] = useState<{ [key: number]: boolean }>(
    {}
  );
  const [showModal, setShowModal] = useState<boolean>(false);
  const [currentMessage, setCurrentMessage] = useState<string>("");

  const today: Date = new Date();
  const startDate: Date = getStartDate();

  // Load opened doors from localStorage on component mount
  useEffect(() => {
    const savedDoors = localStorage.getItem("openedDoors");
    if (savedDoors) {
      setOpenedDoors(JSON.parse(savedDoors));
    }
  }, []);

  // Check if a specific door is unlocked
  const isDoorUnlocked = (doorIndex: number): boolean => {
    const doorDate = new Date(startDate);
    doorDate.setDate(startDate.getDate() + doorIndex);
    return today >= doorDate;
  };

  // Handle opening a door
  const handleOpenDoor = (doorNumber: number, message: string): void => {
    const newOpenedDoors = { ...openedDoors, [doorNumber]: true };
    setOpenedDoors(newOpenedDoors);
    localStorage.setItem("openedDoors", JSON.stringify(newOpenedDoors));

    setCurrentMessage(message);
    setShowModal(true);
  };

  const closeModal = (): void => {
    setShowModal(false);
    setCurrentMessage("");
  };

  // Generate door data
  const doors: DoorData[] = doorMessages.map((message, index) => {
    const doorNumber = index + 1;
    return {
      number: doorNumber,
      message,
      isUnlocked: isDoorUnlocked(index),
      isOpened: !!openedDoors[doorNumber],
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          For My Love ❤️
        </h1>
        <p className="text-lg text-gray-600">
          Each day holds a new message for you.
        </p>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
        {doors.map((door) => (
          <Door
            key={door.number}
            number={door.number}
            message={door.message}
            isUnlocked={door.isUnlocked}
            isOpened={door.isOpened}
            onOpen={handleOpenDoor}
          />
        ))}
      </div>

      {/* Modal for displaying messages */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4">
            <div className="text-center">
              <p className="text-gray-800 text-lg mb-6 whitespace-pre-line">
                {currentMessage}
              </p>
              <button
                onClick={closeModal}
                className="bg-pink-500 hover:bg-paink-600 text-white font-semibold py-2 px-6 rounded-full transition duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
