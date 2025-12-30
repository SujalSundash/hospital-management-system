import { CiLocationOn } from "react-icons/ci";
import { FaMobileAlt } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";
import { featuress } from "../Navlinks";

const Hero2 = () => {
  return (
    <div className="w-full bg-[#f5f3f3]">
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex items-center gap-4">
          <FaMobileAlt className="text-blue-400 text-4xl" />
          <div>
            <p className="text-gray-400 text-sm">Give us a Call</p>
            <h2 className="text-xl font-medium">1-888-123-4567</h2>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <MdMailOutline className="text-blue-400 text-4xl" />
          <div>
            <p className="text-gray-400 text-sm">Send us a Message</p>
            <h2 className="text-xl font-medium">medical-clinic@mail.com</h2>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <CiLocationOn className="text-[#4575bd] text-4xl" />
          <div>
            <p className="text-gray-400 text-sm">Visit our Location</p>
            <h2 className="text-xl font-medium">3213 Suitland Street</h2>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row text-white container mx-auto max-w-7xl">
        <div className="bg-[#3EB7D6] flex-1 p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">Top Doctors</h2>
          <p className="mb-6 text-sm md:text-base">
            Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel
            nibh et elit mollis commodo et nec augue tristique sed volutpat.
          </p>
          <button className="border border-white py-2 px-5 rounded hover:bg-white hover:text-[#3EB7D6] transition duration-200">
            Read More
          </button>
        </div>

        <div className="bg-[#0593D3] flex-1 p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">24 Hours Service</h2>
          <p className="mb-6 text-sm md:text-base">
            Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel
            nibh et elit mollis commodo et nec augue tristique sed volutpat.
          </p>
          <button className="border border-white py-2 px-5 rounded hover:bg-white hover:text-[#0593D3] transition duration-200">
            Read More
          </button>
        </div>

        <div className="bg-[#4575bd] flex-1 p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">Opening Hours</h2>
          <div className="space-y-4 text-sm md:text-base">
            <div className="flex justify-between border-b border-white pb-2">
              <span>Monday – Friday</span>
              <span>8.00 – 17.00</span>
            </div>
            <div className="flex justify-between border-b border-white pb-2">
              <span>Saturday</span>
              <span>9.30 – 17.30</span>
            </div>
            <div className="flex justify-between border-b border-white pb-2">
              <span>Sunday</span>
              <span>9.30 – 15.00</span>
            </div>
          </div>
        </div>
      </div>
       <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-[#4575bd] text-2xl sm:text-3xl md:text-4xl font-light mb-4">
          Awesome Theme for Medical and Health Websites
        </h2>
        <p className="text-gray-500 text-base sm:text-lg md:text-2xl font-light mb-12 max-w-3xl mx-auto">
          Medical Clinic WordPress theme was created to offer a perfect solution
          for medical websites.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {featuress.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center transition transform hover:-translate-y-1 duration-300"
            >
              <div className="text-[#4575bd] text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm px-4">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
};

export default Hero2;
