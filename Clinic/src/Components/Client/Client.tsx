import { useRef } from "react";
import Slider from "react-slick";

import blue from "../../assets/blue.png";
import certificate from "../../assets/certificate.jpg";
import certificate2 from "../../assets/certificate2.jpg";
import certificate3 from "../../assets/certificate2.jpg"; // You may want to fix naming
import { GrFormNextLink, GrFormPreviousLink } from "react-icons/gr";

const Client = () => {
  const sliderRef = useRef<Slider | null>(null);

  const next = () => sliderRef.current?.slickNext();
  const previous = () => sliderRef.current?.slickPrev();

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  return (
    <div className="text-gray-800">
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
               Client
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Client 
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto border-b border-gray-200 my-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 px-4">
          {[certificate3, certificate3, certificate3, certificate3].map(
            (img, i) => (
              <img
                key={i}
                src={img}
                alt={`certificate-${i}`}
                className="w-full h-auto rounded-md shadow-md object-cover"
              />
            )
          )}red Blocks
          Home / 
        </div>
      </div>
      <div className="border-b-1 border-gray-300 m-5 container mx-auto"></div>
      <div className="flex items-center justify-center ">
        {" "}
        <div className="flex items-center border-1 border-gray-200 hover:bg-[#5b45bd] mb-10   ">
          <button
            onClick={previous}
            className=" bg-white/50    transition h-10 w-10  flex items-center justify-center "
          >
            <GrFormPreviousLink className="flex items-center size-6 text-gray-500" />
          </button>
        </div>
        <div className="flex items-center border-1 border-gray-200 hover:bg-[#5b45bd] mb-10  ">
          <button
            onClick={next}
            className=" bg-white/50    transition h-10 w-10 flex items-center justify-center "
          >
            <GrFormNextLink className="flex items-center size-6 text-gray-500 " />
          </button>
        </div>
      </div>
      <div className="container mx-auto px-4 mb-16">
        <Slider ref={sliderRef} {...settings}>
          {[
            certificate,
            certificate3,
            certificate2,
            certificate,
            certificate3,
            certificate2,
          ].map((img, i) => (
            <div key={i} className="flex justify-center">
              <img
                src={img}
                alt={`slide-${i}`}
                className="max-h-[400px] w-full object-contain rounded-lg shadow-lg"
              />
            </div>
          ))}
        </Slider>

        <div className="flex justify-center gap-4 mt-6"></div>
      </div>
    </div>
  );
};

export default Client;
