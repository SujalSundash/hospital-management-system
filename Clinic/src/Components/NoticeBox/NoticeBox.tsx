import { useState } from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaInfoCircle,
  FaBell,
  FaCloudDownloadAlt,
  FaTimes,
} from "react-icons/fa";
import blue from "../../assets/blue.png";

const alerts = [
  {
    id: 1,
    type: "success",
    message: "Success Message.",
    icon: <FaCheckCircle className="text-green-500" />,
    bg: "bg-green-50",
    border: "border border-green-200",
    iconBorder: "border-green-500",
  },
  {
    id: 2,
    type: "warning",
    message: "Warning Message.",
    icon: <FaBell className="text-yellow-500" />,
    bg: "bg-yellow-50",
    border: "border border-yellow-200",
    iconBorder: "border-yellow-500",
  },
  {
    id: 3,
    type: "error",
    message: "Error Message.",
    icon: <FaTimesCircle className="text-red-500" />,
    bg: "bg-red-50",
    border: "border border-red-200",
    iconBorder: "border-red-500",
  },
  {
    id: 4,
    type: "info",
    message: "Info Message.",
    icon: <FaInfoCircle className="text-blue-500" />,
    bg: "bg-blue-50",
    border: "border border-blue-200",
    iconBorder: "border-blue-500",
  },
  {
    id: 5,
    type: "download1",
    message: "Download.",
    icon: <FaCloudDownloadAlt className="text-green-500" />,
    bg: "bg-green-50",
    border: "border border-green-200",
    iconBorder: "border-green-500",
  },
  {
    id: 6,
    type: "download2",
    message: "Download.",
    icon: <FaCloudDownloadAlt className="text-gray-600" />,
    bg: "bg-gray-100",
    border: "border border-gray-300",
    iconBorder: "border-gray-600",
  },
];

const NoticeBox = () => {
  const [visibleAlerts, setVisibleAlerts] = useState(alerts);

  const closeAlert = (id: number) =>
    setVisibleAlerts((prev) => prev.filter((a) => a.id !== id));

  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Blog Shortcode
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> /{" "}
              <span className="text-white">Blog Shortcode</span>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 p-6 container mx-auto">
        {visibleAlerts.map(({ id, message, icon, bg, border, iconBorder }) => (
          <div
            key={id}
            className={`relative w-full ${bg} ${border} p-6 flex items-center justify-between  h-30`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-8 h-8 rounded-full border ${iconBorder} flex items-center justify-center`}
              >
                {icon}
              </div>
              <p className="text-gray-700 text-sm">{message}</p>
            </div>
            <button
              onClick={() => closeAlert(id)}
              className="absolute -top-3 -right-3 bg-white w-7 h-7 rounded-full border border-gray-200 shadow flex items-center justify-center text-gray-600 text-xs hover:text-white hover:bg-[#4575bd] "
            >
              <FaTimes />
            </button>ns & Icons
            Home / 
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoticeBox;
