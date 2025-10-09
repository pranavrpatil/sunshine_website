import React, { useState } from "react";
import Sidebar from "../Career/CareerSidebar";
import Why from "../Career/why";
import InternOpening from '../Career/InternOpening'


const CareerPage = () => {
    const [activeView, setActiveView] = useState("");

    return (
        <div className="bg-[#3d3d3d] min-h-screen">

            <Sidebar setActiveView={setActiveView} />

            <div className="ml-[20%] min-h-screen">
                {activeView === "why" && <Why />}
                {activeView === "intern" && <InternOpening />}
                {activeView === "fresher" && <h1>dsvhivs</h1>}
                {activeView === "experience" && <h1>fgdf</h1>}
                {activeView === "" && <Why />}
            </div>
        </div>
    );
};

export default CareerPage;
