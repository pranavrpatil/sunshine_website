import { Card, Image, Text, Title, ActionIcon, Collapse } from '@mantine/core';
import { X } from 'tabler-icons-react';
import { NavLink } from '@mantine/core';
import { IconDimensions, IconCloudDown, IconFileInfo } from '@tabler/icons-react';
import { useState } from 'react';

const SelectedItemCard = ({ title, image, desc, features, specifications, onClose }) => {
    const [techDetailsOpen, setTechDetailsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(null);

    const toggleTechDetails = () => {
        setTechDetailsOpen((prev) => !prev);
    };

    return (
        <Card
            shadow="lg"
            padding="xl"
            component="div"
            className="transition-all duration-300 transform hover:shadow-2xl rounded-xl bg-[#3a3a3a] border border-[#5c5c5c] flex flex-col md:flex-row mx-2 p-6 relative"
        >
            {/* Close Button */}
            <ActionIcon
                onClick={onClose}
                className="absolute top-3 right-3 bg-[#2e2e2e] hover:bg-[#4a4a4a] p-2 rounded-full transition-colors"
                title="Close"
            >
                <X size={20} color="white" />
            </ActionIcon>

            <div className="w-full p-3">
                {/* Image Section */}
                <div className="mb-6 flex items-center justify-center">
                    {image ? (
                        <Image
                            src={image}
                            alt={title || "No image available"}
                            className="rounded-xl shadow-lg border border-[#5c5c5c]"
                            style={{ width: '90%', height: '400px', objectFit: 'cover' }}
                        />
                    ) : (
                        <div className="h-48 bg-[#2e2e2e] flex items-center justify-center rounded-lg border border-[#5c5c5c]">
                            <Text className="text-gray-500">No Image</Text>
                        </div>
                    )}
                </div>

                {/* Title */}
                <Title order={2} className="mb-4 font-bold text-3xl text-[#ffd149] text-center">
                    {title}
                </Title>

                {/* Description */}
                <Text className="text-justify text-md text-[#e1e1e1] leading-relaxed mb-6">
                    {desc}
                </Text>

                {/* Features */}
                <Text className="font-semibold text-lg text-[#ffd149] mb-2">Features:</Text>
                <ul className="space-y-2 list-disc ml-5 mb-6">
                    {features?.map((feature, index) => (
                        <li key={index} className="text-sm text-[#e1e1e1]">
                            {feature}
                        </li>
                    ))}
                </ul>

                {/* Toggle Buttons */}
                <div className="details bg-[#2d2d2d] flex items-center justify-around mt-6 rounded-lg gap-3">
                    <NavLink
                        label="Technical Details"
                        rightSection={<IconFileInfo stroke={2} />}
                        className={`flex p-4 gap-2 text-lg rounded-md text-[#ffbd20] transition-all hover:bg-[#4f4f4f]  ${activeTab === 'technical' ? 'border-b-2 border-[#ffd149]' : ''}`}

                        onClick={() => {
                            toggleTechDetails();
                            if (activeTab === 'technical') {
                                setActiveTab(null);
                            } else {
                                setActiveTab('technical');
                            }

                        }}
                    />
                    <NavLink
                        label="Dimensions"
                        rightSection={<IconDimensions stroke={2} />}
                        className={`flex p-4 gap-2 text-lg text-[#ffbd20] rounded-md transition-all hover:bg-[#4f4f4f]  ${activeTab === 'dimension' ? 'border-b-2 border-[#ffd149]' : ''}`}
                        onClick={() => {
                            setActiveTab('dimension');
                        }}
                    />
                    <NavLink
                        label="Downloads"
                        rightSection={<IconCloudDown stroke={2} />}
                        className={`flex p-4 gap-2 text-lg text-[#ffbd20] rounded-md transition-all hover:bg-[#4f4f4f]  ${activeTab === 'downloads' ? 'border-b-2 border-[#ffd149]' : ''}`}

                        onClick={() => {
                            setActiveTab('downloads');
                        }}
                    />
                </div>

                {/* Specifications Section */}
                <Collapse in={techDetailsOpen}>
                    <div className="mt-6">
                        <Text className="font-semibold text-lg text-[#ffd149] mb-2">Specifications:</Text>
                        <ul className="space-y-3 list-none">
                            {specifications && specifications.length > 0 ? (
                                specifications.map((spec, index) => (
                                    <li key={index} className="bg-[#444444] p-4 rounded-lg shadow-inner border border-[#5c5c5c]">
                                        <p className="text-lg text-[#ffd149] font-semibold">{spec.description}</p>
                                        <p className="text-gray-200">{spec.details}</p>
                                    </li>
                                ))
                            ) : (
                                <li className="text-sm text-gray-500">No specifications available</li>
                            )}
                        </ul>
                    </div>
                </Collapse>
            </div>
        </Card>
    );
};

export default SelectedItemCard;
