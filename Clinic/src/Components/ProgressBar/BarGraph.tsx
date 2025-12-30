"use client";

import { motion } from "framer-motion";

const skills = [
  { label: "Brand Identity", percent: 88 },
  { label: "Graphic Design", percent: 68 },
  { label: "HTML Coding", percent: 84 },
  { label: "Market Analysis", percent: 75 },
  { label: "Support 24/7", percent: 77 },
];

const BarGraph = () => {
  return (
    <div className="w-full px-4 py-16 text-center bg-white">
      <h2 className="text-3xl font-semibold mb-12">Vertical Skills</h2>

      <div className="flex justify-center gap-6 flex-wrap">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center w-40"
          >
            <div className="h-60 w-full bg-gray-200 rounded relative overflow-hidden">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${skill.percent}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className="absolute bottom-0 left-0 w-full bg-sky-400"
              />
            </div>

            <div className="mt-4 text-base font-medium">{skill.label}</div>
            <div className="text-sky-500 font-semibold">{skill.percent}%</div>
            {index === 0 && (
              <p className="text-sm text-gray-500 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BarGraph;
