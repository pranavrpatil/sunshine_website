import Reasons from "../Data/Reasons";

const Why = () => {
    return (
        <div className="w-full bg-gradient-to-r from-[#2e2e2e] to-[#5c5c5c] text-white min-h-screen">
            <div className="w-full max-w-7xl mx-auto px-8 py-4">
                <div className="text-center space-y-6">
                    <h2 className="text-3xl font-extrabold text-[#ffd149]">
                        Why Join Us?
                    </h2>
                    <p className="text-xl text-gray-300 leading-relaxed">
                        We are a small team – we work hard, and play harder. We hire people who are passionate about what they do – not just about their work but in their lives too. We hire from diverse backgrounds and believe that each employee has something different to offer. We work in small, high energy teams – every employee is integral to our success. We offer excellent compensation packages, and provide a fun and challenging environment to enhance your career.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-12">
                    {Reasons.map((res, index) => (
                        <div
                            key={index}
                            className="bg-[#333333] rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                        >
                            <h3 className="text-xl font-semibold text-[#ffd149] mb-4">{res.title}</h3>
                            <p className="text-lg text-gray-200">{res.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Why;
