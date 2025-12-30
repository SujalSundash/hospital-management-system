import { FiPlus } from "react-icons/fi";
import blue from "../../assets/blue.png";
import { doctors } from "../Navlinks";
import { FaMobileAlt } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";
const Horizontal = () => {
  return (
    <div>
      {" "}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Horizontal </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Horizontal
            </p>
          </div>
        </div>
      </div>
      <div>
         <div className="max-w-7xl mx-auto px-4 mt-10 ">
                <div className="mb-8">
                  <p className="text-[#3EB7D6] text-sm tracking-wide">Professionals</p>
                  <h2 className="text-3xl font-semibold text-gray-800">Our Doctors</h2>
                </div>
        
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 ">
                  {doctors.map((doctor, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-lg shadow hover:shadow-md transition duration-300 flex flex-col"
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
                          <FaMobileAlt className="text-blue-700" />
                          {doctor.phone}
                        </p>
                        <p className="flex items-center gap-2">
                          <MdMailOutline className="text-blue-700" />
                          {doctor.email}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-b-1 border-gray-500 mt-10"></div>
              
              </div>
      </div>
    </div>
  );
};

export default Horizontal;
