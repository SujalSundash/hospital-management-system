import { motion } from "framer-motion";
import blue from "../../assets/blue.png";
import custom from "../../assets/Custom.png";

const Custom = () => {
  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <motion.div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto max-w-7xl">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2">
              Custom HTML, CSS, JS Table
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Custom HTML, CSS, JS
            </p>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-10">
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-xl text-gray-700  leading-relaxed">
            Custom HTML, CSS, and JS are powerful instruments for experienced
            developers who want to add their own code, styles, or scripts
            directly to a certain page.
          </h2>
        </div>

        <div className="flex justify-center">
          <img
            src={custom}
            alt="Custom Code Illustration"
            className="w-full max-w-4xl h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Custom;
