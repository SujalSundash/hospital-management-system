// OurDoctor.tsx
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import premium from "../../assets/premium.png";
import doctor2 from "../../assets/doctor2.jpg";
import certificate from "../../assets/certificate.jpg";
import certificate2 from "../../assets/certificate2.jpg";
import { FaFacebook, FaMobileAlt, FaTwitter } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { MdMailOutline } from "react-icons/md";
import { FiPlus } from "react-icons/fi";
import { doctors } from "../Navlinks";
import { TiSocialYoutubeCircular } from "react-icons/ti";
import { Link } from "react-router-dom";

const OurDoctor = () => {
  return (
    <div>
      <div className="relative w-full h-screen">
        <img
          src={premium}
          alt="Our Professional Team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center">
          <div className="container mx-auto max-w-7xl px-6 md:px-16 lg:px-32 text-white">
            <h1 className="text-3xl md:text-5xl font-light mb-4">
              Our Professional Team
            </h1>
            <p className="text-base md:text-lg text-white/90 mb-6 max-w-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque fermentum massa vel enim feugiat gravida.
            </p>
            <button className="bg-white text-[#47b3ce] font-medium px-6 py-2 rounded hover:bg-white/10 hover:text-white border border-white transition duration-300">
              
                <Link to="/Appointments">Book Appointment</Link>

            </button>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-[#47b3ce] text-sm font-medium uppercase mb-2">
          Professional
        </h1>
        <p className="text-2xl font-semibold text-gray-800 mb-6">
          Chief of Medicine
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
          {/* Doctor Image */}
          <div className="w-full h-full">
            <img
              src={doctor2}
              alt="Dr. Nick Sims"
              className="object-cover w-full h-full max-h-80 md:max-h-full"
            />
          </div>

          {/* Doctor Info */}
          <div className="md:col-span-2 flex flex-col justify-between p-6 space-y-4">
            {/* Top Info */}
            <div className="flex flex-col md:flex-row justify-between border-b pb-4">
              <div>
                <h2 className="text-blue-500 text-xl font-semibold">
                  Dr. Nick Sims
                </h2>
                <p className="text-sm text-gray-600">Gynecologist</p>
              </div>
              <div className="mt-4 md:mt-0 text-sm space-y-1 text-gray-700">
                <p className="flex items-center gap-2">
                  <FaMobileAlt className="text-blue-500" />
                  +1-212-555-7575
                </p>
                <p className="flex items-center gap-2">
                  <CiMail className="text-blue-500" />
                  <a
                    href="mailto:example@gmail.com"
                    className="hover:underline"
                  >
                    example@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="text-gray-600 text-sm">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis
                quisquam illum tenetur. Rem debitis, architecto ex nostrum aut
                minima, a tempore non rerum voluptatem sapiente et tempora
                error, eligendi asperiores.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex justify-end gap-3 pt-4">
              {[FaTwitter, FaFacebook, CiMail, TiSocialYoutubeCircular].map(
                (Icon, idx) => (
                  <div
                    key={idx}
                    className="h-10 w-10 border border-gray-300 flex items-center justify-center rounded-full hover:bg-blue-500 hover:text-white transition"
                  >
                    <Icon className="text-lg" />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="mb-8">
          <p className="text-[#3EB7D6] text-sm tracking-wide">Professionals</p>
          <h2 className="text-3xl font-semibold text-gray-800">Our Doctors</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow hover:shadow-md transition duration-300 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative group overflow-hidden rounded-t-lg">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
                <div className="absolute inset-0 bg-blue-700/60 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <FiPlus className="text-white text-5xl" />
                </div>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-blue-700">
                  {doctor.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{doctor.specialty}</p>
                <p className="text-sm text-gray-500 flex-grow">
                  Cum sociis natoque penatibus et magnis dis parturient
                  montesmus.
                </p>
              </div>
              <div className="p-4 border-t text-sm text-gray-700 space-y-2">
                <p className="flex items-center gap-2">
                  <FaMobileAlt className="text-blue-700" /> {doctor.phone}
                </p>
                <p className="flex items-center gap-2">
                  <MdMailOutline className="text-blue-700" /> {doctor.email}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="border-b border-gray-500 mt-10"></div>
        <div className="grid grid-cols-2 m-3 mt-10">
          <div>
            <div className="m-6">
              <h1 className="text-[#3EB7D6]">Professional</h1>
              <h1 className="text-xl text-gray-700">
                Diplomas and Certificates of our Doctors
              </h1>
            </div>
            <p className="text-left text-gray-500 ml-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
              sed natus voluptatibus animi magni, fugiat omnis accusantium ullam
              ipsa.
            </p>
          </div>
          <div className="grid grid-cols-2 m-3">
            {[certificate, certificate2].map((imgSrc, idx) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.3,
              });
              return (
                <motion.img
                  key={idx}
                  ref={ref}
                  src={imgSrc}
                  alt={`Certificate ${idx + 1}`}
                  className="w-full h-full rounded-lg shadow m-2"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-[#3EB7D6] w-full mt-12 py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-white text-xl font-semibold mb-2">
              Subscribe to Newsletter
            </h2>
            <p className="text-white text-sm">
              Get healthy news and solutions to your problems from our experts
            </p>
          </div>
          <div className="sm:flex-row items-center gap-4">
            <input
              type="email"
              placeholder="Your email address..."
              className="w-full sm:flex-1 bg-white/20 border border-white p-3 text-white placeholder-white rounded focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-[#3EB7D6] px-5 py-2 rounded hover:bg-white/90 transition m-4">
              Subscribe!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurDoctor;
