import React, { useState } from "react";
import { IconChevronCompactDown } from "@tabler/icons-react";

const Sidebar = ({ setActiveView }) => {
    const [activeParent, setActiveParent] = useState(null);

    // Links structure
    const links = [
        { name: "Why Sunshine", view: "why", children: [] },
        {
            name: "Current Opening",
            view: "opening",
            children: [
                { name: "Intern", view: "intern" },
                { name: "Fresher", view: "fresher" },
                { name: "Experience", view: "experience" },
            ],
        },
    ];

    // Handle parent link click
    const handleParentClick = (view) => {
        if (activeParent === view) {
            setActiveParent(null);
        } else {
            setActiveParent(view);
        }
    };

    return (
        <div className="fixed left-0 top-20 w-[20%] bg-[#3d3d3d] p-6 flex flex-col justify-between h-[calc(100vh-5rem)] overflow-y-auto z-40">
            <div className="space-y-4">
                {links.map((link) => (
                    <div key={link.view}>
                        {/* Parent link (Services / Products) */}
                        <div
                            className={`flex justify-start items-center space-x-2 p-3 rounded-md transition-all duration-300 
              ${activeParent === link.view
                                    ? "text-[#ffbd20] font-semibold"
                                    : "hover:bg-[#444444] hover:text-white text-[#b0b0b0]"
                                }`}
                            onClick={() =>
                                link.children.length > 0 && handleParentClick(link.view)
                            } // Only toggle if it has children
                        >
                            <span
                                className="text-xl cursor-pointer"
                                onClick={() =>
                                    link.children.length === 0 && setActiveView(link.view)
                                } // Ensure the parent link works even without children
                            >
                                {link.name}
                            </span>
                            {link.children.length > 0 && (
                                <IconChevronCompactDown stroke={2} className="ml-4 text-xl" />
                            )}
                        </div>

                        {/* Children (Products sublinks) */}
                        {link.children.length > 0 && activeParent === link.view && (
                            <div className="pl-4 mt-2 space-y-2">
                                {link.children.map((childLink) => (
                                    <div key={childLink.view}>
                                        <div
                                            className={`p-2 rounded-md transition-all duration-300
                      ${childLink.view === activeParent
                                                    ? "text-[#ffbd20] font-semibold"
                                                    : "hover:bg-[#444444] hover:text-white text-[#b0b0b0]"
                                                }`}
                                        >
                                            <span
                                                className="cursor-pointer"
                                                onClick={() => setActiveView(childLink.view)}
                                            >
                                                {childLink.name}
                                            </span>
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
