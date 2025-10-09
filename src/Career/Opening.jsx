const Opening = ({
    position,
    desc,
    responsibility,
    requirement,
    qualification,
    location,
    googleFormUrl
}) => {
    // Check if the responsibility and requirement are strings, and convert them to arrays.
    const responsibilityList = Array.isArray(responsibility) ? responsibility : responsibility.split(',').map(item => item.trim());
    const requirementList = Array.isArray(requirement) ? requirement : requirement.split(',').map(item => item.trim());

    return (
        <div className="bg-[#333333] p-6 rounded-lg shadow-lg w-full hover:shadow-2xl transform hover:translate-y-2 transition-all duration-300 ease-in-out">
            <h3 className="text-2xl font-semibold text-[#ffd149] mb-4">{position}</h3> {/* Yellow title text */}

            <div className="space-y-4">
                <p className="text-gray-200">
                    <strong className="font-medium">Description:</strong> {desc}
                </p>

                <div className="text-gray-200">
                    <strong className="font-medium">Responsibilities:</strong>
                    <ul className="list-disc pl-6 mt-2">
                        {responsibilityList.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="text-gray-200">
                    <strong className="font-medium">Requirements:</strong>
                    <ul className="list-disc pl-6 mt-2">
                        {requirementList.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <p className="text-gray-200">
                    <strong className="font-medium">Qualifications:</strong> {qualification}
                </p>

                <p className="text-gray-200">
                    <strong className="font-medium">Location:</strong> {location}
                </p>
            </div>

            {/* Apply Now Button */}
            <div className="mt-6">
                <a
                    href={googleFormUrl}
                    target="_blank"
                    className="inline-block px-6 py-3 bg-[#ffd149] text-black rounded-lg shadow-md hover:bg-[#e6b234] transition-all duration-300 ease-in-out"
                >
                    Apply Now
                </a>
            </div>
        </div>
    );
};

export default Opening;
