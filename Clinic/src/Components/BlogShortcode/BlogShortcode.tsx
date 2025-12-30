import { CiHeart, CiZoomIn } from "react-icons/ci";
import { Department, question } from "../Navlinks";
import { useState } from "react";
import blue from "../../assets/blue.png";
import { SlCalender } from "react-icons/sl";
import Newss from "../../assets/Newss.jpg";

const BlogShortcode = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div>
      <div className="text-gray-800">
        <div
          className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
          style={{ backgroundImage: `url(${blue})` }}
        >
          <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
            <div className="container mx-auto  borderb-1 border-gray-500">
              <h1 className="text-3xl md:text-5xl font-bold mb-2 ">
                Blog Shortcode
              </h1>
              <p className="text-sm md:text-base">
                <span className="text-gray-300">Home</span>{" "}
                <span className="text-white">/ Blog Shortcode</span>
              </p>
            </div>
          </div>
        </div>

        <div className=" container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 mt-12 px-4">
          <div className="lg:col-span-3 space-y-6 container mx-auto ">
            <img
              src={Newss}
              alt="News"
              className="w-full h-auto rounded-lg shadow-md object-cover"
            />
            <div className="border-b border-gray-300 p-6 bg-white shadow-sm rounded-md space-y-6">
              <div>
                <h1 className="flex items-center gap-3 text-sm text-gray-500">
                  <SlCalender className="text-blue-400" />
                  June 06, 2016
                </h1>
                <h2 className="text-4xl font-light text-[#4575bd] hover:text-gray-600 transition">
                  7 Ways to Get More Sleep Naturally
                </h2>
              </div>

              <div className="divide-y divide-gray-200 border-b-1 border-gray-200">
                {question.map((item, index) => (
                  <div key={index}>
                    <span className="text-gray-500">{item.question}</span>
                    <button
                      type="button"
                      className="w-20 text-left text-gray-600 flex justify-between items-center py-4 hover:text-black transition"
                      onClick={() =>
                        setActiveIndex(activeIndex === index ? null : index)
                      }
                    >
                      Read More
                    </button>
                    {activeIndex === index && (
                      <div className="p-4 text-gray-600 bg-gray-50 rounded-md">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="font-light flex gap-2 justify-between">
                <h1 className="text-gray-400 gap-2.5">
                  by{" "}
                  <span>
                    <a href="" className="hover:text-gray-400 text-[#4575bd]">
                      cmsmasters
                    </a>
                  </span>
                  <span className="ml-2">In</span>{" "}
                  <span>
                    <a href="" className="hover:text-gray-400 text-[#4575bd]">
                      advise
                    </a>
                  </span>
                </h1>
                <div className="flex gap-1">
                  {" "}
                  <CiHeart className="flex items-center size-6 hover:text-[#4575bd]" />
                  <p className="flex items-center font-light">44</p>
                </div>
              </div>
              <div>
                <img className="w-full" src={Newss} alt="" />
              </div>
              <div>
                <h1 className="flex items-center gap-3 text-sm text-gray-500">
                  <SlCalender className="text-blue-400" />
                  November 06, 2016
                </h1>
                <h2 className="text-3xl font-normal text-[#4575bd] hover:text-gray-600 transition">
                  Helping-children-deal-with-trauma{" "}
                </h2>
              </div>
              <div className="divide-y divide-gray-200  border-b-1 border-gray-200">
                {question.map((item, index) => (
                  <div key={index}>
                    <span className="text-gray-500">{item.question}</span>
                    <button
                      type="button"
                      className="w-20 text-left text-gray-600 flex justify-between items-center py-4 hover:text-black transition"
                      onClick={() =>
                        setActiveIndex(activeIndex === index ? null : index)
                      }
                    >
                      Read More
                    </button>
                    {activeIndex === index && (
                      <div className="p-4 text-gray-600 bg-gray-50 rounded-md">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="font-light flex gap-2 justify-between">
                <h1 className="text-gray-400 gap-2.5">
                  by{" "}
                  <span>
                    <a href="" className="hover:text-gray-400 text-[#4575bd]">
                      cmsmasters
                    </a>
                  </span>
                  <span className="ml-2">In</span>{" "}
                  <span>
                    <a href="" className="hover:text-gray-400 text-[#4575bd]">
                      advise
                    </a>
                  </span>
                </h1>
                <div className="flex gap-1">
                  {" "}
                  <CiHeart className="flex items-center size-6 hover:text-[#4575bd]" />
                  <p className="flex items-center font-light">44</p>
                </div>
              </div>
              <div>
                <img className="w-full" src={Newss} alt="" />
              </div>
              <div className="divide-y divide-gray-200  border-b-1 border-gray-200">
                {question.map((item, index) => (
                  <div key={index}>
                    <span className="text-gray-500">{item.question}</span>
                    <button
                      type="button"
                      className="w-20 text-left text-gray-600 flex justify-between items-center py-4 hover:text-black transition"
                      onClick={() =>
                        setActiveIndex(activeIndex === index ? null : index)
                      }
                    >
                      Read More
                    </button>
                    {activeIndex === index && (
                      <div className="p-4 text-gray-600 bg-gray-50 rounded-md">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="font-light flex gap-2 justify-between">
                <h1 className="text-gray-400 gap-2.5">
                  by{" "}
                  <span>
                    <a href="" className="hover:text-gray-400 text-[#4575bd]">
                      cmsmasters
                    </a>
                  </span>
                  <span className="ml-2">In</span>{" "}
                  <span>
                    <a href="" className="hover:text-gray-400 text-[#4575bd]">
                      advise
                    </a>
                  </span>
                </h1>
                <div className="flex gap-1 mb-10">
                  {" "}
                  <CiHeart className="flex items-center size-6 hover:text-[#4575bd]" />
                  <p className="flex items-center font-light">44</p>
                </div>
              </div>
              {/* <div className="border border-gray-500 hover:bg-[#4575bd] hover:text-white w-35 p-2 flex items-center justify-center ">
                <button className="flex items-center">Load More post</button>
              </div> */}
            </div>
          </div>
          <div className="bg-white shadow-md p-4  ">
            <h1 className="text-xl font-light mb-5">Search</h1>
            <div className="flex items-center border h-10">
              <input
                type="text"
                placeholder="Search news..."
                className="flex-1 px-4 py-2 outline-none text-sm h-full"
              />
              <CiZoomIn className="text-xl text-gray-500 mr-2" />
            </div>
            <div className="mt-10">
              <ul className="space-y-3 text-sm">
                {Department.map((item, idx) => (
                  <li
                    key={idx}
                    className="hover:text-gray-800  font-light transition cursor-pointer  border-b-1 border-gray-500"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogShortcode;
