import React, { useState } from "react";
import Sidebar from "../About/AboutSidebar";
import About from "../About/About";

const AboutPage = () => {
  const [activeView, setActiveView] = useState("overview");

  // Content map for different views
  const content = {
    overview: <About />,
    values: <h1>Core Values</h1>,
    leading: <h1>Leading Team</h1>,
    blogs: <h1>Blogs</h1>,
  };

  return (
    <div className="bg-[#3d3d3d] min-h-screen flex">
      <Sidebar
        setActiveView={setActiveView}
        activeView={activeView}
        className="w-[15%]"
      />
      <div className="ml-[15%] min-h-screen flex-1">
        {/* Render the content based on the active view */}
        {content[activeView] || content["overview"]}
      </div>
    </div>
  );
};

export default AboutPage;
