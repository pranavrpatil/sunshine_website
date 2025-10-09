import React, { useState } from "react";
import FeaturesTabItem from "./FeaturesTabItem";
import featuresTabData from "../Data/FeatureTabData";

const FeaturesTab = () => {
    const [currentTab, setCurrentTab] = useState("tabOne");

    return (
        <>
            <section className="relative pb-20 pt-18.5 lg:pb-22.5">
                <div className="relative mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">

                    {/* Tab Menus Start */}
                    <div className="animate_top flex flex-wrap justify-center rounded-[10px] border border-stroke bg-gradient-to-r from-[#2e2e2e] to-[#5c5c5c] shadow-solid-5 dark:border-strokedark dark:bg-blacksection dark:shadow-solid-6 md:flex-nowrap md:items-center lg:gap-7.5  xl:gap-12.5">
                        {["tabOne", "tabTwo", "tabThree"].map((tab, index) => (
                            <div
                                key={tab}
                                onClick={() => setCurrentTab(tab)}
                                className={`relative flex w-full cursor-pointer items-center gap-4 border-b border-stroke px-6 py-2 last:border-0 dark:border-strokedark dark:bg-blacksection md:w-auto md:border-0 xl:px-13.5 xl:py-5 ${currentTab === tab
                                    ? "active before:absolute before:bottom-0 before:left-0 before:h-1 before:w-full before:rounded-tl-[4px] before:rounded-tr-[4px] before:bg-[#ffbd20]"
                                    : ""
                                    }`}
                            >
                                <div className="flex h-12.5 w-12.5 items-center justify-center rounded-[50%] border border-stroke dark:border-strokedark dark:bg-blacksection">
                                    <p className="text-metatitle3 font-medium text-[#ffbd20] dark:text-white">
                                        {index + 1}
                                    </p>
                                </div>
                                <div className="md:w-3/5 lg:w-auto">
                                    <button className="text-lg font-medium text-[#e0e0e0] dark:text-white xl:text-regular">
                                        {tab === "tabOne"
                                            ? "Vision & Mission"
                                            : tab === "tabTwo"
                                                ? "Design And Development"
                                                : "Quality Policy and Support"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Tab Content Start */}
                    <div className="animate_top mx-auto max-w-c-1154">
                        {featuresTabData.map((feature, key) => (
                            <div
                                className={feature.id === currentTab ? "block" : "hidden"}
                                key={key}
                            >
                                <FeaturesTabItem featureTab={feature} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default FeaturesTab;
