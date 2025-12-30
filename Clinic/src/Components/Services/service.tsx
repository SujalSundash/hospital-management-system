import Slider from "react-slick";
import { departments, services } from "../Navlinks";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef, useState } from "react";

const ServiceSection = () => {
  const sliderRef = useRef<Slider | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [iconHoverIndex, setIconHoverIndex] = useState<number | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="bg-white py-12 px-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Departments Section */}
        <div className="bg-[#4575bd] text-white p-10 rounded-lg flex flex-col justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center md:text-left">
              Departments
            </h2>
            <ul className="space-y-4 text-sm md:text-base">
              {departments.map((item, idx) => (
                <li
                  key={idx}
                  className="hover:text-blue-100 transition cursor-pointer border-b border-white/20 pb-1"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 text-center md:text-left">
            <button className="  text-white hover:text-[#4575bd] text-sm font-semibold px-4 py-2 rounded-full hover:bg-blue-100 transition">
              View All 
            </button>
          </div>
        </div>

        <div className="w-full h-full col-span-1 md:col-span-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <p className="text-[#4575bd] text-2xl font-semibold">Projects Slider</p>
            <div className="flex gap-2 mt-4 sm:mt-0">
              <button
                onClick={() => sliderRef.current?.slickPrev()}
                className="border px-3 py-2 rounded hover:bg-gray-100 transition"
              >
                ←
              </button>
              <button
                onClick={() => sliderRef.current?.slickNext()}
                className="border px-3 py-2 rounded hover:bg-gray-100 transition"
              >
                →
              </button>
            </div>
          </div>

          <Slider ref={sliderRef} {...settings}>
            {services.map((item, idx) => (
              <div key={idx} className="px-2">
                <div
                  className={`relative bg-white shadow hover:shadow-lg transition-transform duration-300 rounded-lg overflow-hidden ${
                    hoveredIndex === idx ? "scale-[1.02]" : ""
                  }`}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => {
                    setHoveredIndex(null);
                    setIconHoverIndex(null);
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />

                  <div
                    className="absolute top-4 right-4 w-10 h-10 bg-white shadow rounded-full p-1 z-30 cursor-pointer"
                    onMouseEnter={() => setIconHoverIndex(idx)}
                    onMouseLeave={() => setIconHoverIndex(null)}
                  >
                    <img
                      src={item.icon}
                      alt="icon"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {iconHoverIndex === idx && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-500">
                      <img
                        src={item.icon}
                        alt="overlay icon"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}

                  <div className="p-4">
                    <h3 className="text-[#4575bd] text-lg font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 border-t border-gray-200 pt-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
