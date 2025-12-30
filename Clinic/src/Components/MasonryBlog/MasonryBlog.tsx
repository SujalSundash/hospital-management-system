import { useState } from "react";
import blue from "../../assets/blue.png";
import Newss from "../../assets/Newss.jpg";
import { question } from "../Navlinks";
import { SlCalender } from "react-icons/sl";
import { CiHeart } from "react-icons/ci";
const MasonryBlog = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div>
      {" "}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Masonry Blog{" "}
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Masonry Blog
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 max-w-7xl m-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((_, postIndex) => (
            <div
              key={postIndex}
              className="bg-white overflow-hidden flex flex-col"
            >
              <img
                src={Newss}
                alt="News"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <SlCalender className="text-blue-400" />
                    {postIndex === 1 ? "November 06, 2016" : "June 06, 2016"}
                  </div>
                  <h2 className="text-2xl font-light text-[#4575bd] hover:text-gray-600 transition duration-300">
                    {postIndex === 1
                      ? "Helping Children Deal With Trauma"
                      : "7 Ways to Get More Sleep Naturally"}
                  </h2>
                </div>

                <div className="divide-y divide-gray-200">
                  {question.map((item, index) => (
                    <div key={index}>
                      <span className="text-gray-500">{item.question}</span>
                      <button
                        type="button"
                        className="w-fit text-left text-gray-600 flex items-center gap-1 py-2 hover:text-black transition"
                        onClick={() =>
                          setActiveIndex(activeIndex === index ? null : index)
                        }
                      >
                        Read More
                      </button>
                      {activeIndex === index && (
                        <div className="p-4 mt-2 text-gray-600 bg-gray-50 rounded-md">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-200 text-sm text-gray-400">
                  <p>
                    by{" "}
                    <a href="#" className="text-[#4575bd] hover:text-gray-400">
                      cmsmasters
                    </a>{" "}
                    in{" "}
                    <a href="#" className="text-[#4575bd] hover:text-gray-400">
                      advise
                    </a>
                  </p>
                  <div className="flex items-center gap-1">
                    <CiHeart className="size-5 hover:text-[#4575bd]" />
                    <span>44</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {[1, 2, 3].map((_, postIndex) => (
            <div
              key={postIndex}
              className="bg-white  overflow-hidden flex flex-col"
            >
              <img
                src={Newss}
                alt="News"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <SlCalender className="text-blue-400" />
                    {postIndex === 1 ? "November 06, 2016" : "June 06, 2016"}
                  </div>
                  <h2 className="text-2xl font-light text-[#4575bd] hover:text-gray-600 transition duration-300">
                    {postIndex === 1
                      ? "Helping Children Deal With Trauma"
                      : "7 Ways to Get More Sleep Naturally"}
                  </h2>
                </div>

                <div className="divide-y divide-gray-200">
                  {question.map((item, index) => (
                    <div key={index}>
                      <span className="text-gray-500">{item.question}</span>
                      <button
                        type="button"
                        className="w-fit text-left text-gray-600 flex items-center gap-1 py-2 hover:text-black transition"
                        onClick={() =>
                          setActiveIndex(activeIndex === index ? null : index)
                        }
                      >
                        Read More
                      </button>
                      {activeIndex === index && (
                        <div className="p-4 mt-2 text-gray-600 bg-gray-50 rounded-md">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-200 text-sm text-gray-400">
                  <p>
                    by{" "}
                    <a href="#" className="text-[#4575bd] hover:text-gray-400">
                      cmsmasters
                    </a>{" "}
                    in{" "}
                    <a href="#" className="text-[#4575bd] hover:text-gray-400">
                      advise
                    </a>
                  </p>
                  <div className="flex items-center gap-1">
                    <CiHeart className="size-5 hover:text-[#4575bd]" />
                    <span>44</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MasonryBlog;
