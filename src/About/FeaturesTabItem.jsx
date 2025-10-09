import React from "react";
import { OverviewStat } from "./OverviewStat";
import OverviewStatData from "../Data/OverviewData";
import { Stats } from "./ComStats";
import CompanyStats from "../Data/StatData";

const FeaturesTabItem = ({ featureTab }) => {
    const { id, title, desc1, desc2, image, imageDark } = featureTab;

    const isDesignAndDevTab = id === "tabTwo";
    const isQualityAndDedication = id === "tabThree";

    return (
        <div className="flex items-center gap-8 lg:gap-16 flex-col md:flex-row bg-gradient-to-r from-[#2e2e2e] to-[#5c5c5c] p-8 rounded-xl shadow-xl text-[#e0e0e0]">
            {/* Text Section */}
            <div className="md:w-1/2 text-center md:text-left">
                <h2 className="mb-5 text-4xl font-extrabold text-[#ffbd20]">
                    {title}
                </h2>
                <p className="mb-5 text-[#d1d1d1] text-lg">{desc1}</p>
                <p className="w-11/12 text-[#c0c0c0]">{desc2}</p>
            </div>

            {/* Image or Stats Section */}
            <div className="md:w-1/2 w-full flex justify-center items-center">
                {isDesignAndDevTab ? (
                    <OverviewStat stats={OverviewStatData} className="pt-5" />
                ) : isQualityAndDedication ? (
                    <Stats stats={CompanyStats} className="pt-5" />
                ) : (
                    <div className="relative mx-auto aspect-[562/366] max-w-[550px] w-full rounded-lg overflow-hidden shadow-lg transform transition-transform duration-500 hover:scale-105">
                        <img
                            src={imageDark}
                            alt={title}
                            className="w-full h-auto object-contain rounded-lg shadow-md"
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default FeaturesTabItem;
