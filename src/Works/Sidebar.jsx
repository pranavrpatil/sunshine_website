import React, { useState, useEffect } from "react";
import { IconChevronCompactDown } from "@tabler/icons-react";

const Sidebar = ({ setActiveView, activeView }) => {
  const [activeParent, setActiveParent] = useState(null);

  // Define your sidebar links
  const links = [
    { name: "Services", view: "services", children: [] },
    {
      name: "Products",
      view: "products",
      children: [
        { name: "Telecom", view: "telecom" },
        { name: "Customised Power", view: "power" },
        { name: "Industrial Control", view: "control" },
        { name: "Electric Vehicle", view: "vehicle" },
      ],
    },
  ];

  // Automatically open the correct parent menu if a child is active
  useEffect(() => {
    const parentWithActiveChild = links.find(
      (link) =>
        link.children &&
        link.children.some((child) => child.view === activeView)
    );
    if (parentWithActiveChild) {
      setActiveParent(parentWithActiveChild.view);
    }
  }, [activeView]);

  // Toggle dropdown open/close
  const handleParentClick = (view) => {
    setActiveParent((prev) => (prev === view ? null : view));
  };

  return (
    <div className="fixed left-0 top-20 w-[20%] bg-[#3d3d3d] p-6 flex flex-col justify-between h-[calc(100vh-5rem)] overflow-y-auto z-40">
      <div className="space-y-4">
        {links.map((link) => (
          <div key={link.view}>
            {/* Parent link */}
            <div
              className={`flex justify-start items-center space-x-2 p-3 rounded-md transition-all duration-300 
                ${activeView === link.view
                  ? "text-[#ffbd20] font-semibold"
                  : "hover:bg-[#444444] hover:text-white text-[#b0b0b0]"
                }`}
              onClick={() =>
                link.children.length > 0 && handleParentClick(link.view)
              }
            >
              <span
                className="text-xl cursor-pointer"
                onClick={() =>
                  link.children.length === 0 && setActiveView(link.view)
                }
              >
                {link.name}
              </span>
              {link.children.length > 0 && (
                <IconChevronCompactDown stroke={2} className="ml-4 text-xl" />
              )}
            </div>

            {/* Child links */}
            {link.children.length > 0 && activeParent === link.view && (
              <div className="pl-4 mt-2 space-y-2">
                {link.children.map((childLink) => (
                  <div key={childLink.view}>
                    <div
                      className={`p-2 rounded-md transition-all duration-300 cursor-pointer
                        ${activeView === childLink.view
                          ? "text-[#ffbd20] font-semibold"
                          : "hover:bg-[#444444] hover:text-white text-[#b0b0b0]"
                        }`}
                      onClick={() => setActiveView(childLink.view)}
                    >
                      {childLink.name}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
