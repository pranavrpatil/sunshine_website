import image from '../assets/About/about1.png';
import FeaturesTab from './FeatureTab';

const About = () => {
    return (
        <>
            <div className="flex flex-col gap-6 p-8 text-[#e0e0e0] bg-gradient-to-r from-[#2e2e2e] to-[#5c5c5c]">
                {/* Header Section */}
                <section id='about'>
                    <div className="text-center">
                        <div className="title text-4xl text-[#ffbd20] font-bold mb-2">
                            Sunshine Powertronics
                        </div>
                        <div className="subtitle mt-2 text-xl italic text-[#d1d1d1] opacity-80">
                            Empowering the Future with Innovation & Reliability
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-wrap justify-between items-center mt-6 gap-3">
                        <div className="w-full sm:w-[48%] rounded-lg overflow-hidden shadow-lg">
                            <img
                                src={image}
                                alt="Sunshine Powertronics"
                                className="w-[90%] h-[90%] object-cover transform transition-transform duration-500 hover:scale-105"
                            />
                        </div>

                        <div className="description text-justify w-full sm:w-[48%] text-lg text-[#e0e0e0] leading-relaxed">
                            <p className="mb-4">
                                Founded in 2015, Sunshine Powertronics stands at the forefront of Telecom Cooling Solutions, Customized Power Systems, Industrial Control, and Electric Vehicle products. We blend cutting-edge technology with high-efficiency power conversion to offer solutions that redefine industry standards.
                            </p>
                            <p className="mb-4">
                                From Indian roots to a global presence, our expertise lies in delivering top-tier performance and cost-effective solutions without compromising on quality. Our talented engineering team crafts solutions tailored to your exact needs, with a sharp focus on innovation, reliability, and global compliance.
                            </p>
                            <p className="mb-4">
                                But that’s not all. At Sunshine, we go beyond products — we provide end-to-end design and development services, including simulation, prototyping, embedded firmware development, and PCB layout design.
                            </p>
                            <p>
                                When it comes to complete electronic solutions, trust Sunshine to light the way forward. Your journey to excellence starts here. 🌟
                            </p>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section id='values'>
                    <FeaturesTab />
                </section>

                {/* Leading Team Section */}
                <section id='leading' className="py-16">
                    <div className="text-center mb-12">
                        <div className="text-5xl text-[#ffbd20] font-extrabold mb-4">
                            Leading Team
                        </div>
                        <p className="text-lg text-[#b0b0b0]">
                            Meet the visionaries behind Sunshine Powertronics Pvt. Ltd., driving innovation and excellence in technology.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-12 px-4">
                        {/* Team Member 1 */}
                        <div className="max-w-md bg-[#4f4f4f] p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
                            <div className="text-center mb-6">
                                <div className="text-3xl font-bold text-gray-900">Sunil Chavan</div>
                                <span className="block text-xl text-[#ffbd20] mb-4">Founder</span>
                            </div>
                            <p className="text-lg mb-4">
                                Mr. Sunil Chavan co-founded Sunshine Powertronics Pvt. Ltd. in 2015 with the goal of engineering advanced, high-performance power conversion systems that cater to both domestic and global markets.
                            </p>
                            <p className="text-lg  mb-4">
                                A pioneering entrepreneur with a strong foundation in C, PCB Design, Embedded Linux, and Electronics & Telecommunication. Dedicated to crafting cutting-edge solutions that drive technological progress.
                            </p>

                            <ul className="list-disc pl-5">
                                <li>Earned an M.Tech degree in Instrumentation and Control from Netaji Subhas Institute of Technology, New Delhi.</li>
                                <li>Completed his undergraduate studies in Electronics & Telecommunication from Karmveer Bhaurao Patil College of Engineering, Satara, Maharashtra.</li>
                            </ul>
                        </div>

                        {/* Team Member 2 */}
                        <div className="max-w-md bg-[#4f4f4f] p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
                            <div className="text-center mb-6">
                                <div className="text-3xl font-bold text-gray-900">Ashwin Tayade</div>
                                <span className="block text-xl text-[#ffbd20] mb-4">Founder</span>
                            </div>
                            <p className="text-lg mb-4">
                                Co-founder of Sunshine Powertronics Pvt. Ltd., established in 2015 to engineer high-performance power conversion solutions for global markets.
                            </p>
                            <p className="text-lg mb-4">
                                A forward-thinking entrepreneur with expertise in Circuit & PCB Design, UPS systems, and Solar Energy. Passionate about developing advanced solutions that enhance technological efficiency.
                            </p>

                            <ul className="list-disc pl-5 ">
                                <li>Post Graduate Diploma in Marketing Management from Symbiosis Institute of Management Studies, Pune.</li>
                                <li>Bachelor's degree in Electronics & Telecommunication from Savitribai Phule Pune University.</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default About;
