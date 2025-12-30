import blue from "../../assets/blue.png";
const PixelGap = () => {
  return (
    <div>
      {" "}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">1 Pixel Gap </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / 1 Pixel Gap
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-6xl m-10">
        <div className="grid grid-cols-3 gap-0.5 ">
          <div className="w-full mb-5">
            <div className=" w-full ">
              <img src={blue} alt=" " className="w-full object-cover" />
              <div>
                <a
                  href="Surgery"
                  className="text-xl hover:text-gray-500 text-blue-300  mt-2"
                >
                  Outpatient Surgery
                </a>
                <h1 className="text-gray-500 ">
                  In{" "}
                  <span>
                    <a href="" className="text-blue-400 hover:text-gray-500">
                      Surgery
                    </a>
                  </span>
                </h1>
              </div>
            </div>
          </div>
            <div className="w-full mb-5">
            <div className=" w-full ">
              <img src={blue} alt=" " className="w-full object-cover" />
              <div>
                <a
                  href="Surgery"
                  className="text-xl hover:text-gray-500 text-blue-300  mt-2"
                >
                  Outpatient Surgery
                </a>
                <h1 className="text-gray-500 ">
                  In{" "}
                  <span>
                    <a href="" className="text-blue-400 hover:text-gray-500">
                      Surgery
                    </a>
                  </span>
                </h1>
              </div>
            </div>
          </div>
         <div className="w-full mb-5">
            <div className=" w-full ">
              <img src={blue} alt=" " className="w-full object-cover" />
              <div>
                <a
                  href="Surgery"
                  className="text-xl hover:text-gray-500 text-blue-300  mt-2"
                >
                  Outpatient Surgery
                </a>
                <h1 className="text-gray-500 ">
                  In{" "}
                  <span>
                    <a href="" className="text-blue-400 hover:text-gray-500">
                      Surgery
                    </a>
                  </span>
                </h1>
              </div>
            </div>
          </div>
           <div className="w-full mb-5">
            <div className=" w-full ">
              <img src={blue} alt=" " className="w-full object-cover" />
              <div>
                <a
                  href="Surgery"
                  className="text-xl hover:text-gray-500 text-blue-300  mt-2"
                >
                  Outpatient Surgery
                </a>
                <h1 className="text-gray-500 ">
                  In{" "}
                  <span>
                    <a href="" className="text-blue-400 hover:text-gray-500">
                      Surgery
                    </a>
                  </span>
                </h1>
              </div>
            </div>
          </div>
           <div className="w-full mb-5">
            <div className=" w-full ">
              <img src={blue} alt=" " className="w-full object-cover" />
              <div>
                <a
                  href="Surgery"
                  className="text-xl hover:text-gray-500 text-blue-300  mt-2"
                >
                  Outpatient Surgery
                </a>
                <h1 className="text-gray-500 ">
                  In{" "}
                  <span>
                    <a href="" className="text-blue-400 hover:text-gray-500">
                      Surgery
                    </a>
                  </span>
                </h1>
              </div>
            </div>
          </div>
           <div className="w-full mb-5">
            <div className=" w-full ">
              <img src={blue} alt=" " className="w-full object-cover" />
              <div>
                <a
                  href="Surgery"
                  className="text-xl hover:text-gray-500 text-blue-300  mt-2"
                >
                  Outpatient Surgery
                </a>
                <h1 className="text-gray-500 ">
                  In{" "}
                  <span>
                    <a href="" className="text-blue-400 hover:text-gray-500">
                      Surgery
                    </a>
                  </span>
                </h1>
              </div>
            </div>
          </div>
         
       
          
        </div>
      </div>
      <div className="flex items-center justify-center mb-5">
        <button className="p-3 border-1 border-gray-300">Read more</button>
      </div>
    </div>
  );
};

export default PixelGap;
