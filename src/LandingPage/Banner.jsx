import bannerSrc from '../assets/banner.jpg';

const Banner = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#3d3d3d] overflow-hidden px-6 md:px-20 py-10">
      
      <img
        src={bannerSrc}
        alt="IoT Visual"
        className="absolute opacity-20 object-contain pointer-events-none select-none hidden md:block"
      />

      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Build a <span className="text-yellow-400">Smarter <br /> Future</span> with us
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          Innovative IoT solutions designed to simplify life and empower progress — explore our smart products today.
        </p>

      </div>
    </div>
  );
};

export default Banner;
