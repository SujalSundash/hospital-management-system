import { useState } from "react";
import blue from "../../assets/blue.png";
import { FOQ } from "../Navlinks";
const Accordions = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div>
      {" "}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Toggles & Accordions{" "}
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Toggles & Accordions
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-10 sm:grid-cols-1 lg:grid-cols-2 container mx-auto max-w-6xl m-10">
        <div className="">
          <h1 className="text-2xl mb-5">Accordion</h1>
          <div className="border border-gray-500 shadow-sm divide-y overflow-hidden">
            {FOQ.map((faq, index) => (
              <div key={index}>
                <button
                  type="button"
                  className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition"
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                >
                  <span className="font-medium text-gray-800">
                    {faq.question}
                  </span>
                  <span className="text-2xl text-gray-600">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>
                {activeIndex === index && (
                  <div className="p-4 text-gray-600 bg-gray-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="">
          <h1 className="text-2xl mb-5">Toggle</h1>

          <div className="border-1 border-gray-500 shadow-sm divide-y overflow-hidden">
            {FOQ.map((faq, index) => (
              <div key={index}>
                <button
                  type="button"
                  className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition"
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                >
                  <span className="font-medium text-gray-800">
                    {faq.question}
                  </span>
                  <span className="text-2xl text-gray-600">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>
                {activeIndex === index && (
                  <div className="p-4 text-gray-600 bg-gray-50">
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

export default Accordions;
