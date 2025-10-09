import { Card, Image, Text, Title, ActionIcon } from '@mantine/core';
import { X } from 'tabler-icons-react';
import { Badge, NavLink } from '@mantine/core';
import { IconDimensions, IconCloudDown } from '@tabler/icons-react';

const SelectedItemCard = ({ title, image, desc, features, specifications, onClose }) => {
    return (
        <Card
            shadow="lg"
            padding="xl"
            component="a"
            target="_blank"
            className="transition-all transform hover:shadow-2xl rounded-lg bg-[#3a3a3a] border border-[#5c5c5c] flex flex-col md:flex-row ml-2 mr-2 mx-auto p-6 relative"
        >
            {/* Close Button */}
            <ActionIcon
                onClick={onClose}
                className="absolute top-2 right-2 bg-[#2e2e2e] hover:bg-[#4a4a4a] p-2 rounded-full"
            >
                <X size={20} color="white" />
            </ActionIcon>


            <div className="w-full p-3">
                <div className='mb-6 flex items-center justify-center'>
                    {image ? (
                        <Image
                            src={image}
                            alt={title || "No image available"}
                            className="rounded-lg shadow-md"
                            style={{ width: '90%', height: '400px', objectFit: 'cover' }}
                        />
                    ) : (
                        <div className="h-48 bg-gray-200  rounded-lg">
                            <Text className="text-gray-500">No Image</Text>
                        </div>
                    )}
                </div>

                <div>
                    <Title order={2} className="mb-4 font-bold text-3xl text-[#ffd149]">
                        {title}
                    </Title>

                    {/* Description */}
                    <Text className="text-justify text-md text-[#e1e1e1] leading-relaxed">
                        {desc}
                    </Text>
                    <Text className="font-semibold text-lg text-[#ffd149] mb-2 mt-2 ">Features:</Text>
                    <ul className="space-y-3 list-disc">
                        {features.map((feature, index) => (
                            <li key={index} className="text-sm text-[#e1e1e1]">
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <div className='details flex items-center justify-around mt-5'>

                        <NavLink
                            href="#required-for-focus"
                            label="Technical Details"
                            rightSection={<IconDimensions stroke={2} />}
                            className='flex p-2 gap-2 text-lg'
                        />
                        <NavLink
                            href="#required-for-focus"
                            label="Dimensions"
                            rightSection={<IconDimensions stroke={2} />}
                            className='flex p-2 gap-2 text-lg'
                        />
                        <NavLink
                            href="#required-for-focus"
                            label="Downloads"
                            rightSection={<IconCloudDown stroke={2} />}
                            className='flex p-2 gap-2 text-lg'
                        />
                    </div>
                    <div>
                        <Text className="font-semibold text-lg text-[#ffd149] mb-2 mt-2 ">Features:</Text>
                        <ul className="space-y-3 list-disc">
                            {specifications.map((spec, index) => (
                                <li key={index} className="bg-[#444444] p-4 rounded-lg shadow-md">
                                    <p className="text-lg text-[#ffd149] font-semibold">{spec.description}</p>
                                    <p className="text-gray-200">{spec.details}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

        </Card>
    );
};

export default SelectedItemCard;
