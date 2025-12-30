import { useState } from "react";
import { doctors, faqs } from "../Navlinks";

const BookAppoinment = () => {
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="bg-white px-4 py-12 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-[#4575bd] text-white p-6 md:p-8 rounded-lg shadow-xl w-full">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Book an Appointment
          </h2>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <select className="w-full p-3 rounded bg-white/10 text-white border border-white/30 placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-white">
                  <option className="text-gray-700 bg-amber-200">Select Department</option>
                  <option className="text-gray-700">Cardiology</option>
                  <option className="text-gray-700">Neurology</option>
                  <option className="text-gray-700">Orthopedics</option>
                </select>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 rounded bg-white/10 text-white border border-white/30 placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-3 rounded bg-white/10 text-white border border-white/30 placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              <div className="space-y-4">
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className="w-full p-3 rounded bg-white/10 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
                >
                  <option className="bg-amber-200">Select Doctor</option>
                  {doctors.map((doc, idx) => (
                    <option key={idx} value={doc.name} className="text-gray-700">
                      {doc.name}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full p-3 rounded bg-white/10 text-white border border-white/30 placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <input
                  type="date"
                  className="w-full p-3 rounded bg-white/10 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-white text-[#4575bd] font-semibold px-6 py-3 rounded-md hover:bg-blue-100 transition duration-300 border border-white"
            >
              Make an Appointment
            </button>
          </form>
        </div>

        <div className="w-full">
          <p className="text-sky-600 text-sm font-semibold mb-1 uppercase tracking-wide">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Have Some Questions?
          </h2>

          <div className="border border-gray-200 rounded-xl shadow divide-y">
            {faqs.map((faq, index) => (
              <div key={index}>
                <button
                  type="button"
                  className="w-full p-5 flex justify-between items-center text-left bg-white hover:bg-gray-50 transition"
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                >
                  <span className="font-medium text-gray-800">
                    {faq.question}
                  </span>
                  <span className="text-xl text-gray-500">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>
                {activeIndex === index && (
                  <div className="p-5 text-sm text-gray-600 bg-gray-50 transition-all duration-300 ease-in-out">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppoinment;
