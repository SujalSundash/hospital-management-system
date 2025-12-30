import blue from "../../assets/blue.png";
import { timelineItems } from "../Navlinks";
const Timeline = () => {
  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Timeline Blog{" "}
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> /Timeline Blog
            </p>
          </div>
        </div>
      </div>
      <div>
        <div className="relative px-4 sm:px-10 max-w-7xl mx-auto mt-10">
          {/* <div className="border-l-2 border-gray-300 absolute left-1/2 transform -translate-x-1/2 h-30"></div> */}
          <div className="border-1 border-gray-200 h-50 absolute left-1/2 mt-20"></div>
          <div>
            {timelineItems.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`mb-12 flex flex-col sm:flex-row items-center ${
                    isLeft ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-full sm:w-1/2 sm:px-6 text-center sm:text-right">
                    {isLeft && (
                      <div className="bg-white  inline-block px-4 py-2 border-1 border-gray-200 rounded">
                        <p className="text-sm font-semibold text-gray-600">
                          {item.date}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="w-17 h-25  border-1 border-gray-200 z-10 flex flex-col">
                    <h1 className="text-4xl font-bold flex items-center justify-center  text-[#3EB7D6] ">
                      10
                    </h1>
                    <h1 className="text-3xl  flex items-center justify-center  text-[#3EB7D6] ">
                      Nov
                    </h1>
                    <h1 className="  flex items-center justify-center  text-[#3EB7D6] ">
                      2015
                    </h1>
                  </div>

                  <div className="w-full sm:w-1/2 sm:px-6 mt-4 sm:mt-0">
                    {!isLeft && (
                      <div className="bg-white shadow-md inline-block px-4 py-2 border-1 border-gray-200 rounded mb-4">
                        <p className="text-sm font-semibold text-gray-600">
                          {item.date}
                        </p>
                      </div>
                    )}

                    <div className="bg-white shadow-md p-4 rounded-md border-1 border-gray-200">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 object-cover rounded-md mb-3"
                      />
                      <h3 className="text-xl font-semibold text-blue-600 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">
                        {item.description}
                      </p>
                      <a
                        href={item.link}
                        className="text-blue-500 font-medium hover:underline"
                      >
                        Read More
                      </a>
                      <p className="text-xs text-gray-400 mt-2">
                        In {item.category}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
