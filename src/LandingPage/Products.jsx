// src/components/HomePageProducts.jsx
import { Card, Image, Text, Button, Group } from "@mantine/core";
// import HomePageProductData from "../Data/homePageProductData"; // adjust path as needed
import HomePageProductData from "../Data/HomeProductData";

const HomePageProducts = () => {
    return (
        <div style={{ backgroundColor: "#3d3d3d" }}>
            <div className="pt-10 pb-6">
                <h2 className="text-5xl text-center font-bold text-white mb-2">
                    Our <span className="text-yellow-400">Products</span>
                </h2>
            </div>

            <div className="p-6 flex justify-center">
                <div className="grid gap-20 grid-cols-1 sm:grid-cols-2 ">
                    {HomePageProductData.map((product, index) => (
                        <Card
                            key={index}
                            shadow="lg"
                            radius="lg"
                            withBorder
                            className="bg-[#2e2e2e] shadow-lg hover:shadow-yellow-500/30 transition-shadow duration-300 border border-transparent hover:border-yellow-400 w-full max-w-[500px] mx-auto p-2 rounded-xl"
                        >
                            <Card.Section>
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    className="h-48 w-full object-cover rounded-xl p-2"
                                />
                            </Card.Section>

                            <div className="p-5 text-white">
                                <Text className="text-2xl font-bold mb-3 tracking-wide text-yellow-400">
                                    {product.title}
                                </Text>

                                <Text size="sm" className="text-gray-300 leading-relaxed mb-4 text-justify">
                                    {product.description}
                                </Text>

                                <Group justify="center" className="flex justify-center p-1">
                                    <Button
                                        size="md"
                                        radius="md"
                                        className="bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition-colors duration-200 p-1.5 rounded"
                                    >
                                        Explore More
                                    </Button>
                                </Group>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>

    );
};

export default HomePageProducts;
