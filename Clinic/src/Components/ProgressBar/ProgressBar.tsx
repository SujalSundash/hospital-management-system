import  { useEffect, useState } from "react";
import blue from "../../assets/blue.png";
import { motion } from "framer-motion";
import BarGraph from "./BarGraph";

type Skill = {
  label: string;
  percent: number;
  description?: string;
};

const ProgressSection = () => {
  const horizontalSkills: Skill[] = [
    { label: "Brand Identity", percent: 75 },
    { label: "Graphic Design", percent: 80 },
    {
      label: "HTML Coding",
      percent: 95,
      description:
        "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
    },
    { label: "Market Analysis", percent: 70 },
  ];

  const roundSkills: Skill[] = [
    {
      label: "Photoshop",
      percent: 85,
      description: "Lorem ipsum amet, consectetur adipiscing phasellus. Sagittis semper.",
    },
    {
      label: "Illustrator",
      percent: 70,
      description: "Lorem ipsum amet, consectetur adipiscing phasellus. Sagittis semper.",
    },
    {
      label: "Figma",
      percent: 90,
      description: "Lorem ipsum amet, consectetur adipiscing phasellus. Sagittis semper.",
    },
    {
      label: "UI/UX",
      percent: 75,
      description: "Lorem ipsum amet, consectetur adipiscing phasellus. Sagittis semper.",
    },
  ];

  return (
    <div>
      {/* Banner */}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Counters & Progress Bar</h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Counters & Progress Bar
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Section */}
      <div className="container mx-auto max-w-4xl px-4 py-12 space-y-8">
        <h2 className="text-2xl font-semibold mb-4">Horizontal Progress Bar</h2>
        {horizontalSkills.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <ProgressBarItem label={item.label} percent={item.percent} />
            {item.description && (
              <p className="text-gray-500 text-sm mt-1">{item.description}</p>
            )}
          </motion.div>
        ))}
      </div>

      {/* Round Progress Section */}
      <div className="container mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Round Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {roundSkills.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <RoundProgressItem {...item} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Horizontal Bar Component
const ProgressBarItem = ({ label, percent }: { label: string; percent: number }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setWidth(percent);
    }, 200);
    return () => clearTimeout(timeout);
  }, [percent]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <p className="text-lg font-medium mb-1">{label}</p>
        <p className="text-sm text-black mt-1 font-semibold">{percent}%</p>
      </div>
      <div className="relative w-full bg-gray-200 h-1 rounded overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-sky-500 transition-all duration-1000 ease-in-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

// Round Skill Component
const RoundProgressItem = ({ label, percent, description }: Skill) => {
  const radius = 60;
  const stroke = 6;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center space-y-2">
      <svg width={radius * 2} height={radius * 2}>
        <circle
          stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#2563eb"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize="20"
          fill="#111827"
          fontWeight="500"
        >
          {percent}%
        </text>
      </svg>
      <h3 className="text-lg font-semibold">{label}</h3>
      {description && (
        <p className="text-gray-500 text-sm max-w-[200px]">{description}</p>
      )}
      <BarGraph/>
    </div>
  );
};

export default ProgressSection;
