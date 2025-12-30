import Slider from "react-slick";
import { Services } from "../Navlinks";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef } from "react";
import blue from "../../assets/blue.png";
import ProjectSlider2 from "./ProjectSlider2";

const ProjectSlider = () => {
  const sliderRef = useRef<any>(null);

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="bg-white">
      <div className="">
        <div className="relative w-full h-60 md:h-72 lg:h-80 mb-12">
          <img
            src={blue}
            alt="background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center text-white px-4">
            <div className="container mx-auto text-left max-w-7xl">
              <h1 className="text-2xl md:text-4xl font-semibold mb-2">
                Outpatient Surgery
              </h1>
              <p className="text-sm md:text-base">
                <span className="text-gray-300">Home</span>{" "}
                <span className="text-white">/ Outpatient Surgery</span>
              </p>
              <div className="mt-4 w-16 h-1 bg-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center sm:justify-center mb-6">
          <div className="container mx-auto max-w-full">
            <p className="text-[#4575bd] text-2xl ">Posts Slider</p>
          </div>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <button
              onClick={() => sliderRef.current?.slickPrev()}
              className="border px-4 py-2 rounded hover:bg-gray-100 transition"
            >
              ←
            </button>
            <button
              onClick={() => sliderRef.current?.slickNext()}
              className="border px-4 py-2 rounded hover:bg-gray-100 transition"
            >
              →
            </button>
          </div>
        </div>

        <Slider ref={sliderRef} {...settings}>
          {Services.map((iteem, idx) => (
            <div key={idx} className="px-2">
              <div className="bg-white  shadow-sm overflow-hidden hover:shadow-md transition duration-300 h-full m-5">
                <div className="relative">
                  <img
                    src={iteem.image}
                    alt={iteem.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-[#4575bd] text-lg font-semibold mb-2">
                    {iteem.title}
                  </h3>
                  <p className="text-sm text-gray-600 border-t-1 border-gray-200 pt-2">
                    {iteem.description}
                  </p>
                  <p className="text-sm text-gray-600 border-t-1 border-gray-200 pt-2 mt-5">
                    {iteem.In}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <ProjectSlider2 />
    </section>
  );
};

export default ProjectSlider;
