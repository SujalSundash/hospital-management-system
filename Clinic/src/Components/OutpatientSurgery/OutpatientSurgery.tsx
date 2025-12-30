import { CiLocationOn } from "react-icons/ci";
import { MdMailOutline } from "react-icons/md";
import { FaEnvelope, FaMobileAlt, FaPhone } from "react-icons/fa";
import blue from "../../assets/blue.png";
import doctors from "../../assets/doctors.png";
import { Day, Department, doctors2 } from "../Navlinks";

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
      <div className="">
        <div className="relative w-full h-60 md:h-72 lg:h-80 mb-12">
          <img
            src={blue}
            alt="background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center text-white px-4">
            <div className="container mx-auto text-left max-w-7xl">
              <h1 className="text-2xl md:text-4xl font-semibold mb-2">
                Outpatient Surgery
              </h1>
              <p className="text-sm md:text-base">
                <span className="text-gray-300">Home</span>{" "}
                <span className="text-white">/ Outpatient Surgery</span>
              </p>
              <div className="mt-4 w-16 h-1 bg-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#4575bd] p-6 rounded-md shadow text-white">
              <h2 className="text-2xl font-bold mb-4">Departments</h2>
              <ul className="space-y-4 text-sm font-light">
                {Department.map((item, idx) => (
                  <li
                    key={idx}
                    className="hover:text-gray-300 border-b border-white/20 pb-2 cursor-pointer transition"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#2596be] p-6 rounded-md shadow text-white">
              <h2 className="text-2xl font-bold mb-4">Available Days</h2>
              <ul className="space-y-3 text-sm">
                {Day.map((items, idx) => (
                  <li
                    key={idx}
                    className="hover:text-gray-300 border-b border-white/20 pb-1 cursor-pointer transition"
                  >
                    {items.Days} - {items.time}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#3EB7D6] p-6 rounded-md shadow text-white">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <div className="space-y-4 text-sm">
                <p className="flex items-center gap-2">
                  <CiLocationOn className="text-xl" /> 227 Marion Street
                </p>
                <p className="flex items-center gap-2">
                  <MdMailOutline className="text-xl" />
                  <a
                    href="mailto:medical-clinic@mail.com"
                    className="hover:underline"
                  >
                    medical-clinic@mail.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <FaMobileAlt className="text-xl" /> 1-888-333-444-222
                </p>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="col-span-1 md:col-span-3 space-y-12">
            <div>
              <img
                src={doctors}
                alt="Doctors"
                className="w-full h-96 object-cover rounded-md"
              />
            </div>

            <div>
              <h2 className="text-xl text-[#4575bd] font-semibold mb-4">
                Outpatient Surgery
              </h2>
              <p className="text-gray-600 font-light leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Pellentesque fermentum massa vel enim feugiat gravida...
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-700">
              {["Investigations", "Treatments", "Our Services"].map(
                (title, i) => (
                  <div key={i}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {title}
                    </h3>
                    <div className="h-1 w-10 bg-blue-400 mb-4" />
                    <ul className="space-y-2 text-sm">
                      {investigations.map((item, idx) => (
                        <li
                          key={idx}
                          className="hover:text-blue-600 cursor-pointer"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>

            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
                Awesome Doctors for Medical and Health
              </h2>
              <p className="text-sm text-gray-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
              </p>
            </div>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
              {doctors2.map((doc, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-md shadow-md bg-white"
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
                    <p className="text-sm text-gray-500 mb-2">{doc.role}</p>
                    <p className="text-sm text-gray-600 mb-3">
                      Cum sociis natoque penatibus et magnis dis parturient
                      montesmus.
                    </p>
                    <div className="flex items-center text-sm gap-2 mb-1">
                      <FaPhone className="text-blue-600" /> {doc.phone}
                    </div>
                    <div className="flex items-center text-sm gap-2">
                      <FaEnvelope className="text-blue-600" /> {doc.email}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Appointment Form */}
            <div className="border-t pt-10">
              <div className="mb-6">
                <h2 className="text-xl md:text-2xl font-semibold text-blue-800">
                  Book an Appointment
                </h2>
                <p className="text-sm text-gray-500 mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select
                    name="doctor"
                    className="border border-gray-300 rounded p-3 w-full text-sm focus:ring-2 focus:ring-blue-300"
                  >
                    <option>Select doctor</option>
                    {doctors2.map((d, i) => (
                      <option key={i}>{d.name}</option>
                    ))}
                  </select>
                  <input
                    name="time"
                    type="text"
                    placeholder="Select Time"
                    className="border border-gray-300 rounded p-3 w-full text-sm focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    name="phone"
                    type="text"
                    placeholder="Phone"
                    className="border border-gray-300 rounded p-3 w-full text-sm focus:ring-2 focus:ring-blue-300"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    className="border border-gray-300 rounded p-3 w-full text-sm focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    className="border border-gray-300 rounded p-3 w-full text-sm focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    name="date"
                    type="date"
                    className="border border-gray-300 rounded p-3 w-full text-sm focus:ring-2 focus:ring-blue-300"
                  />
                </div>

                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your Message *"
                  className="border border-gray-300 rounded p-3 w-full text-sm focus:ring-2 focus:ring-blue-300"
                ></textarea>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-3 rounded shadow hover:bg-blue-700 transition"
                >
                  Make an Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OutpatientSurgery;
