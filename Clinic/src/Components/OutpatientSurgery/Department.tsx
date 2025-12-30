import { CiLocationOn } from "react-icons/ci";
import blue from "../../assets/blue.png";
import doctors from "../../assets/doctors.png";
import { Day, Department, doctors2 } from "../Navlinks";
import { MdMailOutline } from "react-icons/md";
import { FaEnvelope, FaMobileAlt, FaPhone } from "react-icons/fa";

const OutpatientSurgery = () => {
  const investigations = [
    "Colonoscopy - $105",
    "Gastroscopy - $225",
    "Allergy testing - $335",
    "Gastrology - $635",
    "Allergy testing - $355",
  ];
  return (
    <>
      {/* Hero Section */}
      <div className="relative w-full h-60 md:h-72 lg:h-70">
        <img
          src={blue}
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute   inset-0 bg-black/50 flex flex-col   text-white px-4 text-center ">
          <div className="mt-40 container mx-auto ">
            <h1 className=" flex justify-baseline text-2xl md:text-4xl font-semibold mb-2  ">
              Outpatient Surgery
            </h1>
            <p className="flex justify-baseline text-sm md:text-base">
              <span className="text-gray-300">Home</span>{" "}
              <span className="text-white">/ Outpatient Surgery</span>
            </p>
            <div className="mt-4 w-16 h-1 bg-white"></div>
          </div>
        </div>
      </div>
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto  p-3">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 text-white">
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
            <div className="col-span-3 mt-10 ">
              <div>
                <img
                  src={doctors}
                  alt=""
                  className="w-full h-120 object-cover "
                />
              </div>

              <div className="">
                <h1 className="m-4 text-xl text-[#4575bd]">
                  Outpatient Surgery
                </h1>
                <p className="font-light text-gray-500">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Pellentesque fermentum massa vel enim feugiat gravida.
                  Phasellus velit risus, euismod a lacus et, mattis condimentum
                  augue. Vivamus fermentum ex quis imperdiet sodales. Sed
                  aliquam nibh tellus, a rutrum turpis pellentesque ac. Nulla
                  nibh libero, tincidunt cursus gravida ut, sodales ut magna.
                  Sed sodales libero sapien, et rutrum mi placerat eget. Nulla
                  vestibulum lacus vel eros eleifend molestie. Cras dapibus
                  ullamcorper dictum. Vivamus nec erat placerat felis
                  scelerisque porttitor in ac turpis. In nec imperdiet turpis.
                  Suspendisse quis orci ut orci pulvinar eleifend. Nulla eu
                  mattis ipsum. Integer eget sagittis nulla. Praesent
                  consectetur lacus et maximus eleifend. Integer non lacus dui.
                  Mauris tortor diam, laoreet quis commodo vitae, sodales vel
                  augue
                </p>
              </div>
              <div className="max-w-7xl mx-auto px-4 py-12 text-gray-800">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-600 mb-16">
                  {["Investigations", "Treatments", "Our Services"].map(
                    (title, i) => (
                      <div key={i}>
                        <h2 className="text-gray-900 text-xl font-semibold mb-2">
                          {title}
                        </h2>
                        <div className="h-[2px] w-12 bg-cyan-400 mb-4" />
                        <ul className="space-y-3 text-sm">
                          {investigations.map((item, idx) => (
                            <li
                              key={idx}
                              className="hover:text-gray-500 transition cursor-pointer"
                            >
                              <a href="#">{item}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  )}
                </div>

                {/* Title */}
                <div className="mb-12 text-center">
                  <h2 className="text-2xl md:text-3xl font-semibold text-blue-800">
                    Awesome Doctors for Medical and Health
                  </h2>
                  <p className="text-sm text-gray-500 mt-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>

                {/* Doctor Cards */}
                <div className="grid gap-6 grid-cols-1 md:grid-cols-3 mb-16">
                  {doctors2.map((doc, idx) => (
                    <div
                      key={idx}
                      className="border border-gray-300 rounded shadow-sm bg-white overflow-hidden"
                    >
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-64 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="text-lg font-bold text-blue-800">
                          {doc.name}
                        </h3>
                        <p className="text-sm mb-3">{doc.role}</p>
                        <p className="text-sm text-gray-600 mb-2">
                          Cum sociis natoque penatibus et magnis dis parturient
                          montesmus.
                        </p>
                        <div className="flex items-center text-sm gap-2 mb-1">
                          <FaPhone className="text-blue-600" />
                          <span>{doc.phone}</span>
                        </div>
                        <div className="flex items-center text-sm gap-2">
                          <FaEnvelope className="text-blue-600" />
                          <span>{doc.email}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Appointment Section */}
                <div className="border-t pt-10">
                  <div className="mb-6 text-left">
                    <h2 className="text-xl md:text-2xl font-semibold text-blue-800">
                      Book an Appointment
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </p>
                  </div>

                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <select className="border border-gray-300 rounded p-2 w-full text-sm">
                        <option>Select doctor</option>
                        {doctors2.map((d, i) => (
                          <option key={i}>{d.name}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Select Time"
                        className="border border-gray-300 rounded p-2 w-full text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Phone"
                        className="border border-gray-300 rounded p-2 w-full text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="border border-gray-300 rounded p-2 w-full text-sm"
                      />
                      <input
                        type="email"
                        placeholder="Your Email"
                        className="border border-gray-300 rounded p-2 w-full text-sm"
                      />
                      <input
                        type="date"
                        className="border border-gray-300 rounded p-2 w-full text-sm"
                        defaultValue="2017-01-02"
                      />
                    </div>

                    <textarea
                      rows={5}
                      placeholder="Your Message *"
                      className="border border-gray-300 rounded p-2 w-full text-sm"
                    ></textarea>

                    <button
                      type="submit"
                      className="bg-white border border-gray-300 px-6 py-2 rounded shadow text-sm hover:bg-gray-100"
                    >
                      Make an Appointment
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OutpatientSurgery;
