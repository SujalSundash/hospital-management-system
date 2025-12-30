import { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { slides } from "../Navlinks";
import Hero2 from "./hero2";
import ServiceSection from "../Services/service";
import Testimonials from "../Testimonials/Testimonials";
import News from "../News/News";
import Book from "../Book/book";
import DoctorsSection from "../Doctors/Doctors";
import Partners from "../Partners/Partners";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  const sliderRef = useRef<Slider | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const next = () => {
    setDirection("right");
    sliderRef.current?.slickNext();
  };

  // const previous = () => {
  //   setDirection("left");
  //   sliderRef.current?.slickPrev();
  // };

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 4000,
    beforeChange: (current: number, next: number) => {
      setDirection(next > current ? "right" : "left");
      setCurrentSlide(next);
    },
  };

  const slideVariants = {
    enter: (dir: "left" | "right") => ({
      opacity: 0,
      x: dir === "right" ? 100 : -100,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: "left" | "right") => ({
      opacity: 0,
      x: dir === "right" ? -100 : 100,
    }),
  };

  return (
    <div>
      <div className="relative w-full h-screen overflow-hidden">
        {/* Image Slider */}
        <Slider ref={sliderRef} {...settings}>
          {slides.map((slide, idx) => (
            <div key={idx} className="w-full h-screen">
              <img
                src={slide.URL}
                alt={`Slide ${slide.id}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </Slider>

        {/* Overlay Text */}
        <div className="absolute inset-0 bg-black/40 flex items-center px-6 md:px-24">
          <div className="text-white container mx-auto max-w-7xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-sm md:text-lg font-light mb-2">
                  Entrust your health to our doctors
                </h3>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                  Healthcare just for kids. <br /> Saving children.
                </h1>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    // onClick={previous}
                    className="border border-white text-white px-6 py-2 rounded-md font-semibold hover:bg-white hover:text-[#2c469d] transition duration-300"
                  >
                <Link to="/Appointments">Book Appointment</Link>
                  </button>
                  <button
                    onClick={next}
                    className="border border-white text-white px-6 py-2 rounded-md font-semibold hover:bg-white hover:text-[#2c469d] transition duration-300"
                  >
                    View Departments
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Other Sections */}
      <Hero2 />
      <ServiceSection />
      <Testimonials />
      <DoctorsSection />
      <News />
      <Book />
      <Partners />
    </div>
  );
};

export default Hero;
