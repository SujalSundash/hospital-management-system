import { CiLocationOn } from "react-icons/ci";
import blue from "../../assets/blue.png";
import { Day, Department } from "../Navlinks";
import { MdMailOutline } from "react-icons/md";
import { FaMobileAlt } from "react-icons/fa";
import Sliderr from "./sliderr";

const DDepartment = () => {
  return (
    <>
      <div className="relative w-full h-60 md:h-72 lg:h-70">
        <img
          src={blue}
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute   inset-0 bg-black/50 flex flex-col   text-white px-4 text-center ">
          <div className="mt-40 container mx-auto max-w-7xl ">
            <h1 className=" flex justify-baseline text-2xl md:text-4xl font-semibold mb-2  ">
              Department{" "}
            </h1>
            <p className="flex justify-baseline text-sm md:text-base">
              <span className="text-gray-300">Home</span>{" "}
              <span className="text-white">/ Department </span>
            </p>
            <div className="mt-4 w-16 h-1 bg-white"></div>
          </div>
        </div>
      </div>
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto  p-3">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 text-white">
           
            <div className="col-span-3 mt-10 ">
              <div>
                <Sliderr />
              </div>
            </div>
             <div className="  text-white p-6  ">
              <div className="bg-[#4575bd]  p-6">
                <h2 className="text-2xl font-bold mb-6">Departments</h2>
                <ul className="space-y-3 text-sm">
                  {Department.map((item, idx) => (
                    <li
                      key={idx}
                      className="hover:text-gray-300  font-light transition cursor-pointer  border-b-1 border-white mb-5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#2596be]  p-4">
                <h2 className="text-2xl font-bold mb-6">Available Days</h2>
                <ul className="space-y-3 text-sm">
                  {Day.map((items, idx) => (
                    <li
                      key={idx}
                      className="hover:text-gray-300 transition cursor-pointer border-b-1 border-white"
                    >
                      {items.Days} - {items.time}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#3EB7D6]  p-3">
                <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
                <p className="flex items-center gap-2 mb-3 border-b-1 border-white">
                  <CiLocationOn className="text-xl" />
                  227 Marion Street
                </p>
                <p className="flex items-center gap-2 mb-3 border-b-1 border-white">
                  <MdMailOutline className="text-xl" />
                  <a
                    href="mailto:medical-clinic@mail.com border-b-1 border-white"
                    className="hover:underline"
                  >
                    medical-clinic@mail.com
                  </a>
                </p>
                <p className="flex items-center gap-2 border-b-1 border-white">
                  <FaMobileAlt className="text-xl" />
                  1-888-333-444-222
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DDepartment;
