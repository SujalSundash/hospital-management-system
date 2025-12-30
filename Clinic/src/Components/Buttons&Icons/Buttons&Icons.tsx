import blue from "../../assets/blue.png";
const ButtonsIcons = () => {
  return (
    <div className="text-gray-800">
      {/* Hero */}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Blog Shortcode
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Blog Shortcode
            </p>
          </div>
        </div>
      </div>
      <div className=" container mx-auto">
        <h1 className="text-3xl flex items-center">
          Unilmited Button Styles. Any Size, Color, Font, Width, Height and
          Icons. Well Animated.
        </h1>
        <div className="grid grid-cols-4 mt-10">
          <div className="w-35 h-15 border-1 border-gray-200 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-[#4575bd] hover:text-white flex items-center justify-center text-xl font-bold">Button</div>
          <div className="w-40 h-15 border-2 border-blue-400 mb-10  hover:bg-white bg-[#4575bd]  hover:text-black text-white flex items-center justify-center text-xl font-bold">Button</div>

        </div>
      </div>
    </div>
  );
  
};

export default ButtonsIcons;
