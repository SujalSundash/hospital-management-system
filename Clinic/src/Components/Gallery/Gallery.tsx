import { useState, useRef } from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { images } from "../Navlinks";
import blue from "../../assets/blue.png";

// Custom arrow components
const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
  <div
    onClick={onClick}
    className="z-10 absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full cursor-pointer duration-500 opacity-0 group-hover:opacity-100 transition"
  >
    <FaChevronLeft />
  </div>
);

const NextArrow = ({ onClick }: { onClick?: () => void }) => (
  <div
    onClick={onClick}
    className="z-10 absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full cursor-pointer duration-500 opacity-0 group-hover:opacity-100 transition"
  >
    <FaChevronRight />
  </div>
);

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (_: number, next: number) => setCurrentSlide(next),
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <div>
      {/* Header Section */}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Social Sharing
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Social Sharing
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 container mx-auto max-w-7xl">
        <div>
          <h1 className="text-2xl m-10">Slider</h1>
          <div className="relative group max-w-3xl mx-auto my-10 overflow-visible">
            <Slider {...settings}>
              {images.map((src, idx) => (
                <div key={idx}>
                  <img
                    src={src}
                    alt={`Slide ${idx + 1}`}
                    className="w-full h-75 object-cover rounded"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
        <div>
          <div className="container mx-auto max-w-7xl px-4 py-10">
            <h1 className="text-2xl mb-10">Hover Slider</h1>

            <div className="relative rounded-lg overflow-hidden shadow-lg group">
              <Slider {...settings} ref={sliderRef}>
                {images.map((src, idx) => (
                  <div key={idx}>
                    <img
                      src={src}
                      alt={`Slide ${idx + 1}`}
                      className="w-full h-64 sm:h-80 md:h-[26rem] object-cover rounded"
                    />
                  </div>
                ))}
              </Slider>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              {images.map((src, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => {
                    setCurrentSlide(idx);
                    sliderRef.current?.slickGoTo(idx);
                  }}
                  className={`w-20 h-20 rounded overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                    currentSlide === idx
                      ? "border-blue-500 scale-105"
                      : "border-transparent hover:scale-105"
                  }`}
                >
                  <img
                    src={src}
                    alt={`Thumb ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-b-1 border-gray-200 container mx-auto max-w-7xl"></div>{" "}
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-3xl m-5">Image Gallery</h1>
        <div className=" grid grid-cols-3 gap-4 mb-20">
          <div>
            <img src={blue} alt="" />
          </div>
          <div>
            <img src={blue} alt="" />
          </div>

          <div>
            <img src={blue} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
