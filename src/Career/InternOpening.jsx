import InternOpeningData from "../Data/InternOpeningData";
import Opening from "./Opening";

const InternOpening = ({ jobOpenings }) => {
    return (
        <div className="w-full bg-gradient-to-r from-[#333333] to-[#555555] text-white min-h-screen py-8"> {/* Adjusted gradient colors */}
            {InternOpeningData.length > 0 ? (
                <div className="flex w-full mx-auto px-6">
                    {/* The cards container is now full-width */}
                    <div className="flex flex-col gap-5 w-full">
                        {InternOpeningData.map((job, index) => (
                            <Opening key={index} {...job} />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center text-lg text-gray-300 mt-16">
                    <p>No job openings available at the moment.</p>
                </div>
            )}
        </div>
    );
};

export default InternOpening;
