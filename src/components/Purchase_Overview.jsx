import React from "react";
import purchaseIcon from "../assets/Purchase.svg";
import costIcon from "../assets/Cost.svg";
import cancelIcon from "../assets/Cancel.svg";
import returnIcon from "../assets/Profit.svg";
import supplierIcon from "../assets/Suppliers.svg";
import categoryIcon from "../assets/Categories.svg";

const Purchase_Overview = () => {
  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-[70%] bg-white rounded-xl p-4 text-gray-600">
        <p className="font-medium mb-4">Purchase Overview</p>
        <div className="grid grid-cols-2 md:flex md:justify-between gap-y-4 text-center">
          {[
            { icon: purchaseIcon, label: "Purchase", value: "82" },
            { icon: costIcon, label: "Cost", value: "₹13,573" },
            { icon: cancelIcon, label: "Cancel", value: "5" },
            { icon: returnIcon, label: "Return", value: "₹17,432" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center flex-1 px-2"
            >
              <img src={item.icon} alt={item.label} className="w-7 h-7 mb-2" />
              <span className="font-semibold text-lg">{item.value}</span>
              <span className="text-xs text-gray-400 mt-1">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full md:w-[30%] bg-white rounded-xl p-4 text-gray-600">
        <p className="font-medium mb-4">Product Summary</p>
        <div className="grid grid-cols-2 text-center gap-4 md:flex md:gap-0 md:justify-evenly">
          <div className="flex flex-col items-center">
            <img src={supplierIcon} alt="Suppliers" className="w-7 h-7 mb-2" />
            <span className="font-semibold text-lg">31</span>
            <span className="text-xs text-gray-400 mt-1">Total Suppliers</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={categoryIcon} alt="Categories" className="w-7 h-7 mb-2" />
            <span className="font-semibold text-lg">21</span>
            <span className="text-xs text-gray-400 mt-1">Total Categories</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Purchase_Overview;
