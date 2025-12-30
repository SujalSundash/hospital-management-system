import { useEffect } from "react";
import { motion, useAnimation, type Variants,  } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Partner } from "../Navlinks"; 

const variants: Variants = {
  hidden: { opacity: 0,  },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      delay: i * 0.2,
    },
  }),
};

const Partners = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true }); 

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <div className="w-full bg-[#f5f3f3] pt-10">
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        <h2 className="text-gray-500 font-light text-lg mb-6">Partners</h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {Partner.map((partner, idx) => (
            <motion.div
              key={idx}
              className="bg-white w-full rounded shadow flex items-center justify-center hover:scale-105 transition-transform duration-300"
              variants={variants}
              initial="hidden"
              animate={controls}
              custom={idx} 
            >
              <img
                src={partner.image}
                alt={`Partner Logo ${idx + 1}`}
                className="max-h-30 w-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-[#3EB7D6] w-full mt-12 py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-white text-xl font-semibold mb-2">
              Subscribe to Newsletter
            </h2>
            <p className="text-white text-sm">
              Get healthy news and solutions to your problems from our experts
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <input
              type="email"
              placeholder="Your email address..."
              className="w-full sm:flex-1 bg-white/20 border border-white p-3 text-white placeholder-white rounded focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-[#3EB7D6] px-5 py-2 rounded hover:bg-white/90 transition">
              Subscribe!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
