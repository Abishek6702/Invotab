import React from "react";
import { X } from "lucide-react";

const SupplierFilterPanel = ({ show, onClose }) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-40 transition-transform duration-300 ${
        show ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center p-4 border-b">
        <h3 className="text-lg font-semibold text-gray-700">Filter Suppliers</h3>
        <button onClick={onClose}>
          <X className="w-6 h-6 text-gray-500" />
        </button>
      </div>
      <div className="p-4">
        {/* Add your filter fields here */}
        <p className="text-gray-500 text-sm">Coming soon...</p>
      </div>
    </div>
  );
};

export default SupplierFilterPanel;
