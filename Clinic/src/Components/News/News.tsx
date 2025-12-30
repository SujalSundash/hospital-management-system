// src/components/News.tsx

import Slider from "react-slick";
import { services } from "../Navlinks";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef } from "react";
import background2 from "../../assets/background2.jpg"; // Replace with real image like in your screenshot

const News = () => {
  const sliderRef = useRef<any>(null);

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 3,
    autoplay: true,
    autoplaySpeed: 3000,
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
    <div className="bg-white py-10 px-4 sm:px-6 lg:px-8 max-w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <p className="text-[#4575bd] font-medium text-sm">Latest News</p>
              <h2 className="text-2xl font-semibold text-gray-800">
                Be the first to read
              </h2>
            </div>
            <div className="flex gap-2 mt-4 sm:mt-0">
              <button
                onClick={() => sliderRef.current?.slickPrev()}
                className="border p-2 rounded hover:bg-gray-100"
              >
                ←
              </button>
              <button
                onClick={() => sliderRef.current?.slickNext()}
                className="border p-2 rounded hover:bg-gray-100"
              >
                →
              </button>
            </div>
          </div>

          <Slider ref={sliderRef} {...settings}>
            {services.map((item, idx) => (
              <div key={idx} className="px-2">
                <div className="bg-white rounded overflow-hidden">
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover"
                    />
                  
                  </div>
                  <div className="p-4">
                    <h3 className="text-[#4575bd] font-semibold text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 border-t pt-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        <div className="relative overflow-hidden rounded">
          <img
            src={background2} 
            alt="Health Insurance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0bg-opacity-40"></div>
          <div className="absolute bottom-6 left-6 text-[#4575bd] z-10">
            <h3 className="text-2xl font-semibold text-white">Health Insurance</h3>
            <p className="text-sm">Medcenter with individual approach</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
