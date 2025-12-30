import Slider from "react-slick";
import { services } from "../Navlinks";
import { useRef, useState } from "react";

const ProjectSlider2 = () => {
  const sliderRef = useRef<any>(null);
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
    <div>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div className="container mx-auto max-w-full">
            <p className="text-[#4575bd] text-2xl">Projects Slider</p>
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
          {services.map((item, idx) => (
            <div key={idx} className="px-2">
              <div
                className={`relative bg-white shadow-sm hover:shadow-md transition duration-300 h-full m-5 rounded-md overflow-hidden ${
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
                  className="w-full h-48 object-cover transition-transform duration-500"
                />

                <div
                  className="absolute top-4 right-4 w-10 h-10 bg-white shadow z-30 group cursor-pointer"
                  onMouseEnter={() => setIconHoverIndex(idx)}
                  onMouseLeave={() => setIconHoverIndex(null)}
                >
                <div className="h-full w-full">
                    <img
                    src={item.icon}
                    alt="icon"
                    className="w-full h-full object-cover"
                  />
                </div>
                </div>

                {iconHoverIndex === idx && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20 transition-all duration-700 w-full h-full">
                    <img
                      src={item.icon}
                      alt="overlay icon"
                      className="w-full h-full object-contain animate-fade-in"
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
  );
};

export default ProjectSlider2;
