import SelectedItemCard from "./SelectedItemCard";
import TelecomData from "../Data/TelecomData";
import { useState, useEffect } from "react";
import ItemCard from "./ItemCard";
import ItemList from "./ItemsList";

const Telecom = () => {
    const [selectedItem, setSelectedItem] = useState(TelecomData[0]);
    const [mobileView, setMobileView] = useState(false);

    // Unified click handler for both ItemCard and ItemList
    const handleItemClick = (item) => {
        setSelectedItem(item);
    };

    const handleCloseSelectedItem = () => {
        setSelectedItem(null);
    };

    // Detect the screen width and set mobileView state
    useEffect(() => {
        const handleResize = () => {
            setMobileView(window.innerWidth <= 640); // Tailwind's sm breakpoint is 640px
        };

        handleResize(); // Check initially on mount
        window.addEventListener("resize", handleResize); // Listen to window resize

        // Cleanup the event listener when the component is unmounted
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="flex bg-gradient-to-r from-[#2e2e2e] to-[#5c5c5c] ">
            {/* Conditional rendering based on mobileView */}
            {!mobileView ? (
                // Desktop or tablet view
                <div className="w-[80%] mt-3">
                    {selectedItem && (
                        <div className="mb-5">
                            <SelectedItemCard
                                title={selectedItem.title}
                                image={selectedItem.image}
                                desc={selectedItem.desc}
                                features={selectedItem.features}
                                specifications={selectedItem.specifications}
                                onClose={handleCloseSelectedItem}
                            />
                        </div>
                    )}

                    {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                        {TelecomData.map((item) => (
                            <div key={item.id} className="p-2">
                                <div className="flex flex-col h-full bg-[#3a3a3a] shadow-lg rounded-lg">
                                    <ItemCard
                                        title={item.title}
                                        image={item.image}
                                        desc={item.desc}
                                        features={item.features}
                                        specifications={item.specifications}
                                        onClick={() => handleItemClick(item)}
                                        className="text-[#ffd149]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div> */}
                </div>
            ) : (
                // Mobile view
                <div className="w-full mt-3">
                    {TelecomData.map((item) => (
                        <div key={item.id} className="mb-5">
                            <SelectedItemCard
                                title={item.title}
                                image={item.image}
                                desc={item.desc}
                                features={item.features}
                                specifications={{ specifications }}
                                onClose={handleCloseSelectedItem}
                            />
                        </div>
                    ))}
                </div>
            )}

            {/* Right: ItemList section (visible only on non-mobile views) */}
            {!mobileView && (
                <div className="w-[20%] mt-3 p-4 bg-[#3a3a3a] rounded-lg border border-[#5c5c5c]">
                    {TelecomData.map((item) => (
                        <ItemList
                            key={item.id}
                            title={item.title}
                            onClick={() => handleItemClick(item)}
                            isSelected={selectedItem && selectedItem.title === item.title}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Telecom;
