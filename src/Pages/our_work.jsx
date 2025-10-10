import React, { useState } from "react";
import Sidebar from "../Works/Sidebar";
import Services from "../Works/Services";
import Telecom from "../Products/Telecom";
import Power from "../Products/Power";
import Control from "../Products/Control";
import EV from "../Products/EV";

const Our_work = () => {
  // Track the selected view in state
  const [activeView, setActiveView] = useState("services");

  return (
    <div className="bg-[#3d3d3d] min-h-screen">
      {/* Sidebar */}
      <Sidebar setActiveView={setActiveView} activeView={activeView} />

      {/* Right Side - Content Area */}
      <div className="ml-[20%] min-h-screen">
        {activeView === "services" && <Services />}
        {activeView === "telecom" && <Telecom />}
        {activeView === "power" && <Power />}
        {activeView === "control" && <Control />}
        {activeView === "vehicle" && <EV />}
        {activeView === "" && <Services />}
      </div>
    </div>
  );
};

export default Our_work;
