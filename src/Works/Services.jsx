import { Container, Title, Text, Image } from '@mantine/core';
import design from "../assets/Services/design.jpg";
import compliance from "../assets/Services/compliance.png";
import prototyping from "../assets/Services/desing-proto.png";

const Services = () => {
    return (
        <div className="w-full bg-gradient-to-r from-[#2e2e2e] to-[#5c5c5c] text-[#e1e1e1] min-h-scree ">
            <div className="w-full mx-5 p-2">

                {/* Section with Detailed Descriptions (Flexbox) */}
                <Container className="py-5 mt-2 mb-8">
                    {/* Design Services */}
                    <div className="flex flex-wrap flex-col md:flex-row gap-6 mb-8">
                        <div className="flex flex-col md:flex-row gap-5">
                            <div className="flex-1 max-w-[500px]">
                                <Image
                                    src={design}
                                    alt="Design Service"
                                    className="rounded-lg shadow-md"
                                    style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                                />
                            </div>
                            <div className="flex-1 max-w-[500px]">
                                <Title order={2} className="mb-3 font-bold text-3xl text-[#ffd149]">Design</Title>
                                <Text className="text-justify">
                                    At Sunshine Powertronics, we specialize in providing top-notch design services for a range of industries. From concept development to fully executed designs, we deliver scalable and user-centric solutions.<br />
                                    Our team of experts will guide you through the entire design process to create the best solutions for your business needs. Whether it's digital design, hardware layout, or user experience optimization, we've got you covered.<br />
                                    Contact us today for a design consultation!
                                </Text>
                            </div>
                        </div>
                    </div>

                    {/* Prototyping Services */}
                    <div className="flex flex-wrap flex-col md:flex-row gap-6 mb-8">
                        <div className="flex flex-col md:flex-row gap-5">
                            <div className="flex-1 max-w-[500px]">
                                <Title order={2} className="mb-3 font-bold text-3xl text-[#ffd149] justify-right">Prototyping</Title>
                                <Text className="text-justify">
                                    At Sunshine Powertronics, we offer a comprehensive range of prototyping services to empower your product development journey. Our expert team specializes in transforming your ideas into tangible prototypes, whether on paper, digitally, or in physical form.<br />
                                    From initial concept sketches, PCB Layouts, Embedded Firmware & Monitoring Software to interactive digital prototypes and 3D printing, we provide tailored solutions to suit your specific needs. Our meticulous prototyping process ensures cost-effective development, streamlined communication, and enhanced user experiences.<br />
                                    Explore our portfolio to witness the impact of our prototyping expertise or contact us today to discuss how we can bring your concepts to life with precision and innovation.
                                </Text>
                            </div>
                            <div className="flex-1 max-w-[500px]">
                                <Image
                                    src={prototyping}
                                    alt="Prototyping Service"
                                    className="rounded-lg shadow-md"
                                    style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Compliance Services */}
                    <div className="flex flex-wrap flex-col md:flex-row gap-6 mb-8">
                        <div className="flex flex-col md:flex-row gap-5">
                            <div className="flex-1 max-w-[500px]">
                                <Image
                                    src={compliance}
                                    alt="Compliance Service"
                                    className="rounded-lg shadow-md"
                                    style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                                />
                            </div>
                            <div className="flex-1 max-w-[500px]">
                                <Title order={2} className="mb-3 font-bold text-3xl text-[#ffd149]">Compliance</Title>
                                <Text className="text-justify">
                                    At Sunshine Powertronics, we specialize in providing top-notch compliance services like UL, CE, BIS & similar certifications to businesses of all sizes and industries.<br />
                                    Our dedicated team of compliance experts is committed to helping you navigate the complex regulatory landscape seamlessly. From ensuring adherence to industry-specific standards and regulations to developing robust compliance strategies, we provide you with the necessary tools to meet compliance standards across various markets.<br />
                                    Discover how we can tailor our compliance solutions to your unique needs by reaching out for a consultation today.
                                </Text>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </div>
    );
};

export default Services;
