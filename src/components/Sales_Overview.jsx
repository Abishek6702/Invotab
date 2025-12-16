import React from "react";
import sales from "../assets/sales.svg";
import revenue from "../assets/Revenue.svg";
import profit from "../assets/Profit.svg";
import cost from "../assets/Cost.svg";
import quantity from "../assets/Quantity.svg";
import way from "../assets/On the way.svg";

const Sales_Overview = () => {
  return (
    <div className="flex flex-col md:flex-row gap-6">

      <div className="w-full md:w-[70%] bg-white rounded-xl p-4 text-gray-600">
        <p className="font-medium mb-4">Sales Overview</p>


        <div className="grid grid-cols-2 md:flex md:justify-between gap-y-4 text-center">
          {[
            { icon: sales, label: "Sales", value: "₹832" },
            { icon: revenue, label: "Revenue", value: "₹18,300" },
            { icon: profit, label: "Profit", value: "₹868" },
            { icon: cost, label: "Cost", value: "₹17,432" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center flex-1 px-2 "
            >
              <img src={item.icon} alt={item.label} className="w-7 h-7 mb-2" />
              <span className="font-semibold text-lg">{item.value}</span>
              <span className="text-xs text-gray-400 mt-1">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

     
      <div className="w-full md:w-[30%] bg-white rounded-xl p-4 text-gray-600">
        <p className="font-medium mb-4">Inventory Summary</p>
        <div className="grid grid-cols-2 text-center gap-4 md:flex md:gap-0 md:justify-evenly">
          <div className="flex flex-col items-center">
            <img src={quantity} alt="Quantity" className="w-7 h-7 mb-2" />
            <span className="font-semibold text-lg">868</span>
            <span className="text-xs text-gray-400 mt-1">Quantity in Hand</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={way} alt="To be received" className="w-7 h-7 mb-2" />
            <span className="font-semibold text-lg">200</span>
            <span className="text-xs text-gray-400 mt-1">To be received</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales_Overview;
