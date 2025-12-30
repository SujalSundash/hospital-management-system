// About.tsx
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

import premium from "../../assets/premium.png";
import hospital from "../../assets/hospital.png";
import certificate from "../../assets/certificate.jpg";
import certificate2 from "../../assets/certificate2.jpg";
import certificate3 from "../../assets/certificate3.jpg";
import doctor2 from "../../assets/doctor2.jpg";

import { Professionals, stats } from "../Navlinks";

const About = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div>
      {/* Hero Section */}
      <div className="relative w-full h-screen">
        <img
          src={premium}
          alt="Clinic Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-end text-white px-4 md:px-12 lg:px-24">
          <div className="max-w-xl text-left">
            <h1 className="text-3xl md:text-5xl font-light mb-4">
              About our Clinic
            </h1>
            <p className="text-base md:text-lg mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque fermentum massa vel enim feugiat gravida. Phasellus
              velit risus, euismod a lacus et, mattis condimentum augue.
            </p>
            <button className="bg-white text-blue-700 font-medium px-6 py-2 rounded hover:bg-blue-100 transition">
              View All Departments
            </button>
          </div>
        </div>
      </div>

      {/* Professionals Accordion */}
      <div className="container mx-auto mt-10 px-4">
        <div className="mb-6">
          <h1 className="text-[#3EB7D6] font-light">Professionals</h1>
          <p className="text-xl font-semibold">Welcome to Medical Clinic</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img
              src={hospital}
              alt="Hospital"
              className="w-full h-auto rounded-lg shadow"
            />
          </div>
          <div>
            <div className="border border-gray-300 shadow-sm divide-y divide-gray-300 overflow-hidden rounded">
              {Professionals.map((item, index) => (
                <div key={index}>
                  <button
                    type="button"
                    className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition"
                    onClick={() =>
                      setActiveIndex(activeIndex === index ? null : index)
                    }
                  >
                    <span className="font-medium text-gray-800">
                      {item.questions}
                    </span>
                    <span className="text-2xl text-gray-600">
                      {activeIndex === index ? "−" : "+"}
                    </span>
                  </button>
                  {activeIndex === index && (
                    <div className="p-4 text-gray-600 bg-gray-50">
                      {item.answers}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CountUp Stats Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-center">
          {stats.map((item, index) => {
            const [ref, inView] = useInView({
              triggerOnce: true,
              threshold: 0.5,
            });

            return (
              <motion.div
                ref={ref}
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300"
              >
                <div className="flex justify-center">{item.icon}</div>
                <h2 className="text-3xl font-extrabold text-blue-600 mt-2">
                  {inView && (
                    <CountUp end={item.value} duration={item.duration} />
                  )}
                </h2>
                <p className="mt-2 text-sm text-gray-700 font-medium">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Doctor Cards Section */}
      <div className="container mx-auto mt-10 px-4">
        <div className="mb-6">
          <h1 className="text-[#3EB7D6] font-light">Professionals</h1>
          <p className="text-xl font-semibold">Welcome to Medical Clinic</p>
        </div>
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Embrace your Health",
              "Primary Health Care",
              "Achieving Better Health Care",
            ].map((title, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <img
                  src={doctor2}
                  alt="Doctor"
                  className="w-full h-60 object-cover rounded-md"
                />
                <h1 className="text-xl font-semibold text-gray-900 mt-4 text-left">
                  {title}
                </h1>
                <div className="h-1 w-20 bg-blue-400 mx-auto mt-2 mb-4 rounded left-0"></div>
                <p className="text-gray-600 text-left">
                  It is a long established fact that a reader will be distracted
                  by the readable content of a page when looking at its layout.
                  The point of using Lorem Ipsum is that it has a more-or-less
                  normal distribution of letters.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates with Animation */}
      <div className="container mx-auto px-4 py-12">
        <p className="text-sm text-sky-500 font-medium mb-2">Professionals</p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          Diplomas and Certificates of our Doctors
        </h2>
        <p className="text-gray-600 max-w-3xl mb-10">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout. The point of using
          Lorem Ipsum is that it has a more-or-less normal distribution of letters,
          as opposed to using ‘Content here, content here’, making it look like
          readable English.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[certificate, certificate2, certificate3].map((img, idx) => {
            const [ref, inView] = useInView({
              triggerOnce: true,
              threshold: 0.3,
            });

            return (
              <motion.img
                key={idx}
                ref={ref}
                src={img}
                alt={`Certificate ${idx + 1}`}
                className="w-full h-full object-cover rounded-lg shadow"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
