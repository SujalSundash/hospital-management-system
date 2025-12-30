import React, { type JSX } from "react";
import { FaPrint, FaFolder, FaLayerGroup, FaGift } from "react-icons/fa";
import { motion, type Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import blue from "../../assets/blue.png";

interface Feature {
  icon: JSX.Element;
  title: string;
  description: string;
}
const features: Feature[] = [
  {
    icon: <FaPrint />,
    title: "Fully Responsive",
    description:
      "Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero.",
  },
  {
    icon: <FaFolder />,
    title: "Free Plugins Included",
    description:
      "Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero.",
  },
  {
    icon: <FaLayerGroup />,
    title: "Pixel‑Perfect Design",
    description:
      "Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero.",
  },
  {
    icon: <FaGift />,
    title: "Extensive Documentation",
    description:
      "Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero.",
  },
];

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const TimelineColumn: React.FC<{ items: Feature[]; blueFirst?: boolean }> = ({
  items,
  blueFirst = false,
}) => (
  <div className="relative">
    <span className="absolute left-7 top-0 h-full w-px bg-gray-300" />

    <div className="space-y-24">
      {items.map((f, i) => {
        const { ref, inView } = useInView({
          triggerOnce: true,
          threshold: 0.2,
        });

        const active = blueFirst ? i === 0 || i === 2 : i % 2 === 0;
        const circleClasses = active
          ? "bg-blue-700 text-white"
          : "bg-white text-blue-600 border border-gray-200";
        return (
          <motion.div
            ref={ref}
            key={f.title}
            custom={i}
            variants={fadeVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex gap-6"
          >
            <div
              className={`shrink-0 w-[90px] h-[90px] rounded-full flex items-center justify-center text-3xl shadow
                          ${circleClasses}`}
            >
              {f.icon}
            </div>

            <div className="max-w-xl">
              <h3 className="text-3xl font-semibold text-gray-800">
                {f.title}
              </h3>
              <p className="mt-4 text-gray-600 leading-relaxed">
                {f.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
);

const IconLists: React.FC = () => (
  <div>
    <div
      className="relative w-full h-60 md:h-72 lg:h-80 bg-center bg-cover"
      style={{ backgroundImage: `url(${blue})` }}
    >
      <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
        <div className="container mx-auto max-w-7xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Icon Lists</h1>
          <p className="text-base">
            <span className="text-gray-300">Home</span> / Icon Lists
          </p>
        </div>
      </div>
    </div>

    <div className="container mx-auto max-w-7xl px-4 py-24">
      <div className="grid md:grid-cols-2 gap-24">
        <TimelineColumn items={features} blueFirst />

        <div className="md:hidden h-px bg-gray-200 my-16" />

        <TimelineColumn items={features} />
      </div>
    </div>
  </div>
);

export default IconLists;
