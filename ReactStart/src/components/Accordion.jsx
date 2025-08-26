import React, { useState } from "react";
import {X,Plus} from "lucide-react"
const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-800 text-white rounded-md mb-4 shadow-md">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center px-4 py-3 focus:outline-none"
      >
        <span className="text-left text-2xl/[36px]">{question}</span>
        <span className="text-2xl">{isOpen ? <X/> : <Plus/>}</span>
      </button>

      <div
        className={`px-4 pb-4 text-gray-300 transition-all duration-300 ease-in-out ${
          isOpen ? "block" : "hidden"
        }`}
      >
        {answer}
      </div>
    </div>
  );
};

export default AccordionItem;
