import { useState } from "react";
import { Clinics } from "../Navlinks";
import { motion, AnimatePresence } from "framer-motion";

const Slider = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [iconHoverIndex, setIconHoverIndex] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {Clinics.map((item, idx) => (
        <motion.div
          key={idx}
          className="relative bg-white rounded-md shadow-sm hover:shadow-xl transition overflow-hidden cursor-pointer"
          initial={{ scale: 1 }}
          animate={{ scale: hoveredIndex === idx ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => {
            setHoveredIndex(null);
            setIconHoverIndex(null);
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-48 object-cover transition-transform duration-300"
          />

          <div
            className="absolute top-4 right-4 w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center z-30"
            onMouseEnter={() => setIconHoverIndex(idx)}
            onMouseLeave={() => setIconHoverIndex(null)}
          >
            <img
              src={item.icon}
              alt="icon"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <AnimatePresence>
            {iconHoverIndex === idx && (
              <motion.div
                className="absolute inset-0 bg-black/60 z-20 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <motion.img
                  src={item.icon}
                  alt="overlay"
                  className="w-50 h-100 object-contain"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="p-4 bg-white">
            <h3 className="text-lg font-semibold text-blue-800">
              {item.title}
            </h3>
            <p className="text-sm text-blue-500">{item.subtitle}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Slider;
