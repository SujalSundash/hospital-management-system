import blue from "../../assets/blue.png";
const Images = () => {
  return (
    <div>
      {" "}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Images </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Images
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl">
        <div className="w-full m-10">
          <img src={blue} alt="" className="w-full object-center h-100" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-10 container mx-auto max-w-7xl">
        <div className="w-full m-10">
          <img src={blue} alt="" className="w-full object-center h-70" />
        </div>
        <div className="w-full m-10">
          <img src={blue} alt="" className="w-full object-center h-70" />
        </div>
        <div className="w-full m-10">
          <img src={blue} alt="" className="w-full object-center h-70" />
        </div>
      </div>
    </div>
  );
};

export default Images;
