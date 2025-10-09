import React, { useState } from "react";
import { IconChevronCompactDown } from "@tabler/icons-react";

const Sidebar = ({ setActiveView, activeView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (view, sectionId, event) => {
    event.preventDefault();
    setActiveView(view);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      className={`fixed left-0 top-20 w-[15%] bg-[#3d3d3d] p-6 flex flex-col justify-between h-[calc(100vh-5rem)] shadow-lg text-[#b0b0b0] z-40 overflow-y-auto
            ${isOpen ? "fixed top-0 left-0 z-50 w-full h-full md:w-[15%]" : "hidden md:block"}`}
    >
      {/* Mobile menu toggle button */}
      <div className="md:hidden flex justify-between items-center mb-4">
        <button
          className="text-[#ffbd20] hover:text-[#b0b0b0] text-xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close Sidebar" : "Open Sidebar"}
        >
          <IconChevronCompactDown size={24} />
        </button>
      </div>

      {/* Links */}
      <div className={`space-y-4 ${isOpen ? "block" : "hidden"} md:block`}>
        <div className="flex flex-col text-xl gap-2">
          <a
            href="#about"
            onClick={(e) => handleLinkClick("Sunshine", "about", e)}
            className="cursor-pointer hover:text-white p-2 rounded-md transition-all duration-300 hover:bg-[#454545] hover:p-3"
          >
            Sunshine
          </a>
          <a
            href="#values"
            onClick={(e) => handleLinkClick("Core Values", "values", e)}
            className="cursor-pointer hover:text-white p-2 rounded-md transition-all duration-300 hover:bg-[#454545] hover:p-3"
          >
            Core Values
          </a>
          <a
            href="#leading"
            onClick={(e) => handleLinkClick("Leading", "leading", e)}
            className="cursor-pointer hover:text-white p-2 rounded-md transition-all duration-300 hover:bg-[#454545] hover:p-3"
          >
            Leadership
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
