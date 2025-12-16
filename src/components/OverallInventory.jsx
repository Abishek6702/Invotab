import React from "react";
import {
  FaTags,
  FaBox,
  FaStar,
  FaExclamationTriangle,
  FaBan,
} from "react-icons/fa";

const cardData = [
  {
    label: "Categories",
    value: 14,
    icon: <FaTags />,
    iconColor: "text-blue-500",
    glow: "shadow-blue-200",
    bg: "bg-white/30",
  },
  {
    label: "Total Products",
    value: 868,
    icon: <FaBox />,
    iconColor: "text-yellow-500",
    glow: "shadow-yellow-200",
    bg: "bg-white/30",
  },
  {
    label: "Top Selling",
    value: 5,
    icon: <FaStar />,
    iconColor: "text-purple-500",
    glow: "shadow-purple-200",
    bg: "bg-white/30",
  },
  {
    label: "Low Stocks",
    value: 12,
    icon: <FaExclamationTriangle />,
    iconColor: "text-red-400",
    glow: "shadow-red-200",
    bg: "bg-white/30",
  },
  {
    label: "Out of Stocks",
    value: 2,
    icon: <FaBan />,
    iconColor: "text-red-600",
    glow: "shadow-red-300",
    bg: "bg-white/30",
  },
];

const OverallInventory = () => {
  return (
    <div className="px-4 py-2">
      <p className="font-medium text-gray-600 mb-2">Sales Overview</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
        {cardData.map((card, idx) => (
          <div
            key={idx}
            className={`
              ${card.bg}
              p-3
              flex flex-col items-center
              transition
              duration-300
              group
              ${idx !== cardData.length - 1 ? "border-r border-gray-300" : ""}
              relative
              overflow-hidden
            `}
          >
            <div className={`mb-1 text-2xl ${card.iconColor} animate-bounce `}>
              {card.icon}
            </div>
            <span className="text-gray-600  font-medium ">{card.label}</span>
            <span className="text-md font-medium text-gray-500 ">
              {card.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverallInventory;
