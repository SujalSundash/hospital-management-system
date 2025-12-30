import blue from "../../assets/blue.png";
import doctor1 from "../../assets/doctor1.jpg";
const Large = () => {
  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Large gap </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Large gap
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-flow-col grid-rows-4 gap-4 container mx-auto max-w-7xl">
        <div className=" ...">
          <img src={doctor1} alt="" />
        </div>
        <div className="col-span-2  ...">
          {" "}
          <img src={doctor1} alt="" />
        </div>
        {/* <div className="col-span-2 row-span-2 ...">
          {" "}
          <img src={doctor1} alt="" />
        </div> */}
      </div>
    </div>
  );
};

export default Large;
