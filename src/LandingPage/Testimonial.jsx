import { Avatar, Rating } from "@mantine/core";
import testimonials from "../Data/TestimonialData";

const Testimonials = () => {
  return (
    <div className="bg-[#2b2b2b] py-16 px-6 md:px-12 lg:px-20">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          What <span className="text-yellow-400">Clients</span> Say About Us?
        </h2>
        <p className="text-gray-400 mt-4 text-sm md:text-base max-w-xl mx-auto">
          Real experiences from real customers who trust our work.
        </p>
      </div>

      {/* Testimonial Cards */}
      <div className="flex justify-evenly flex-wrap gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="flex flex-col w-[300px] border-yellow-400 p-4 border rounded-xl mt-10 gap-3 bg-[#3a3a3a] shadow-md"
          >
            <div className="flex items-center gap-3">
              <Avatar className="!h-14 !w-14" src="avatar.png" alt="Client avatar" />
              <div>
                <div className="text-lg font-semibold" style={{ color: '#e7e7e7' }}>
                  {testimonial.name}
                </div>
                {/* <Rating value={testimonial.rating} fractions={2} readOnly /> */}
              </div>
            </div>

            <div className="text-sm italic" style={{ color: '#b0b0b0' }}>
              “{testimonial.testimonial}”
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
