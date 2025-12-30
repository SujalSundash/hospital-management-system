import blue from "../../assets/blue.png";

const SpecialHeadings = () => {
  return (
    <div>
      {/* Banner Section */}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Special Headings
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Special Headings
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-6">
        <h1 className="text-blue-600 text-7xl font-light">Choose any Color</h1>

        <h2 className="text-8xl font-bold text-black">Size</h2>

        <h2 className="text-4xl font-light text-black">Weight</h2>

        <h2
          className="text-5xl font-bold italic text-black"
          style={{ fontFamily: "'Lobster', cursive" }}
        >
          Google Font
        </h2>

        <h2 className="text-2xl italic font-medium text-black">and Style</h2>
      </div>

      <link
        href="https://fonts.googleapis.com/css2?family=Lobster&display=swap"
        rel="stylesheet"
      />
    </div>
  );
};

export default SpecialHeadings;
