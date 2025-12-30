import { useState } from "react";
import { FaCheck, FaTimes, FaBell, FaCloudDownloadAlt, FaInfo, FaTimesCircle } from "react-icons/fa";

const alertStyles = {
  success: {
    bg: "bg-[#FDFFF7]",
    border: "border-[#cde3bc]",
    iconBorder: "border-[#8ec059]",
    icon: <FaCheck className="text-[#8ec059] text-sm" />,
    text: "Success Message.",
  },
  error: {
    bg: "bg-[#FFF8F8]",
    border: "border-[#f4cccc]",
    iconBorder: "border-[#e06666]",
    icon: <FaTimesCircle className="text-[#e06666] text-sm" />,
    text: "Error Message.",
  },
  info: {
    bg: "bg-[#fbfcfe]",
    border: "border-[#c9d8f0]",
    iconBorder: "border-[#6d9eeb]",
    icon: <FaInfo className="text-[#6d9eeb] text-sm" />,
    text: "Info Message.",
  },
  warning: {
    bg: "bg-[#FFFCF8]",
    border: "border-[#ffe599]",
    iconBorder: "border-[#f6b26b]",
    icon: <FaBell className="text-[#f6b26b] text-sm" />,
    text: "Warning Message.",
  },
  downloadGreen: {
    bg: "bg-[#F8FFF8]",
    border: "border-[#d9ead3]",
    iconBorder: "border-[#76a5af]",
    icon: <FaCloudDownloadAlt className="text-[#76a5af] text-sm" />,
    text: "Download.",
  },
  downloadGray: {
    bg: "bg-[#f7f7f7]",
    border: "border-[#cccccc]",
    iconBorder: "border-[#6d6d6d]",
    icon: <FaCloudDownloadAlt className="text-[#6d6d6d] text-sm" />,
    text: "Download.",
  },
};

const Alert = ({ type }: { type: keyof typeof alertStyles }) => {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const { bg, border, icon, text, iconBorder } = alertStyles[type];

  return (
    <div className={`relative w-full max-w-2xl ${bg} border ${border} p-6 flex items-center justify-between`}>
      <div className="flex items-center gap-4">
        <div className={`w-8 h-8 rounded-full border ${iconBorder} flex items-center justify-center`}>
          {icon}
        </div>
        <p className="text-gray-600 text-sm">{text}</p>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute -top-3 -right-3 bg-white w-7 h-7 rounded-full border border-gray-200 shadow flex items-center justify-center text-gray-600 text-xs hover:text-black"
      >
        <FaTimes />
      </button>
    </div>
  );
};

const AlertMessages = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Alert type="success" />
      <Alert type="warning" />
      <Alert type="error" />
      <Alert type="downloadGreen" />
      <Alert type="info" />
      <Alert type="downloadGray" />
    </div>
  );
};

export default AlertMessages;
