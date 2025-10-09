import { useState } from 'react';

const ItemCard = ({ title, image, onClick }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className={`bg-[#3a3a3a] rounded-lg p-6 transition-transform duration-200 ease-in-out transform ${hovered ? 'scale-105 shadow-xl' : 'scale-100'} hover:bg-[#4a4a4a]`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={onClick}
        >
            <div className="overflow-hidden rounded-lg">
                {image ? (
                    <img
                        src={image}
                        alt={title || "No image available"}
                        className="w-full h-48 object-cover rounded-lg transition-transform duration-200 ease-in-out transform hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-48 bg-gray-200 flex justify-center items-center rounded-lg">
                        <span className="text-gray-500">No Image</span>
                    </div>
                )}
            </div>

            <h2 className="mt-4 text-xl font-semibold text-[#ffd149]">{title}</h2>
        </div>
    );
};

export default ItemCard;
