import { RiErrorWarningFill, RiErrorWarningLine } from "react-icons/ri";
import blue from "../../assets/blue.png";
import { IoLocationOutline } from "react-icons/io5";
import { GoMail } from "react-icons/go";
import { AiOutlineMobile } from "react-icons/ai";
const Contact = () => {
  return (
    <div className="text-gray-800">
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  borderb-1 border-gray-500">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Contact</h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span>{" "}
              <span className="text-white">/ Contact</span>
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#e5e8eb] min-h-96 flex flex-col justify-center items-center text-center px-4">
        <div className="bg-[#6d6d6d] text-white rounded-full p-4 mb-4">
          <RiErrorWarningLine className="size-10 text-white  rounded-full" />
        </div>

        <h1 className="text-xl md:text-2xl font-normal text-[#2d2d2d]">
          Oops! Something went wrong.
        </h1>

        <p className="text-sm text-gray-600 mt-2 max-w-md">
          This page didn’t load Google Maps correctly. See the JavaScript
          console for technical details.
        </p>
      </div>
      <div className="flex flex-col container mx-auto md:flex-row justify-between w-full p-6 gap-8 bg-white text-[#444]">
        <div className="w-full md:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold">Contact info</h2>
          <p className="text-sm leading-relaxed">
            Lorem Ipsum proin gravida nibh vel velit auctor aliquet. Aenean
            sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum,
            nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate
            cursus. Suspendisse in orci enim proin gravida nibh vel velit auctor
            aliquet.
          </p>
          <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-center">
            <div>
              <div className="text-4xl flex items-center justify-center">
                <div>
                  <RiErrorWarningFill className="flex items-center justify-center" />
                </div>
              </div>
              <p className="font-semibold mt-2">Oops! Something went wrong.</p>
              <p className="text-xs mt-1">
                This page didn't load Google Maps correctly. See the JavaScript
                console for technical details.
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between pt-4">
             <div>
              <h3 className="font-semibold mb-5">Main Campus in Chicago</h3>
              <p className="text-sm flex items-center gap-2.5 mb-5" >
                <IoLocationOutline />
                Brooklyn, CH 10036, United States
              </p>
              <p className="text-sm flex items-center gap-2.5 mb-5 text-blue-400">
                <GoMail />
                medical@medicalclinic.com
              </p>
              <p className="text-sm flex items-center gap-2.5 mb-5 ">
                <AiOutlineMobile />
                1-222-3242-2242
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-5">Main Campus in Chicago</h3>
              <p className="text-sm flex items-center gap-2.5 mb-5" >
                <IoLocationOutline />
                Brooklyn, CH 10036, United States
              </p>
              <p className="text-sm flex items-center gap-2.5 mb-5 text-blue-400">
                <GoMail />
                medical@medicalclinic.com
              </p>
              <p className="text-sm flex items-center gap-2.5 mb-5 ">
                <AiOutlineMobile />
                1-222-3242-2242
              </p>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 ">
          <h2 className="text-2xl font-semibold mb-4">Book an Appointment</h2>
          <form className="space-y-4">
            <div className="flex gap-4">
              <select className="border-1 border-gray-200 w-full p-2 rounded text-sm">
                <option>Select doctor</option>
              </select>
              <select className="border-1 border-gray-200 w-full p-2 rounded text-sm">
                <option>Select Time</option>
              </select>
            </div>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border-1 border-gray-200 w-full p-2 rounded text-sm"
              />
              <input
                type="text"
                placeholder="Phone"
                className="border-1 border-gray-200 w-full p-2 rounded text-sm"
              />
            </div>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Your Email"
                className="border-1 border-gray-200 w-full p-2 rounded text-sm"
              />
              <input
                type="date"
                defaultValue="2017-01-02"
                className="border-1 border-gray-200 w-full p-2 rounded text-sm"
              />
            </div>
            <textarea
              placeholder="Your Message *"
              className="border-1 border-gray-200 w-full p-2 rounded text-sm h-40"
            ></textarea>
            <button
              type="submit"
              className="bg-gray-200 p-2 px-4  rounded text-sm hover:bg-gray-300"
            >
              Make an Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
