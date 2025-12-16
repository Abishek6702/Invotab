import React, { useState } from "react";
import { X } from "lucide-react";

const AddOrderModal = ({ isOpen, onClose, onAdd }) => {
  const [form, setForm] = useState({
    productName: "",
    productId: "",
    category: "",
    orderValue: "",
    quantity: "",
    unit: "",
    buyingPrice: "",
    deliveryDate: "",
    notify: true,
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setForm({
      productName: "",
      productId: "",
      category: "",
      orderValue: "",
      quantity: "",
      unit: "",
      buyingPrice: "",
      deliveryDate: "",
      notify: true,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg sm:max-w-2xl md:max-w-3xl relative p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-700">
            Add New Order
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 p-2 cursor-pointer rounded-full border border-gray-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Product Name",
                name: "productName",
                placeholder: "Enter product name",
              },
              {
                label: "Product ID",
                name: "productId",
                placeholder: "Enter product ID",
              },
              {
                label: "Category",
                name: "category",
                placeholder: "Select product category",
              },
              {
                label: "Order Value",
                name: "orderValue",
                placeholder: "Enter order value",
              },
              {
                label: "Quantity",
                name: "quantity",
                placeholder: "Enter product quantity",
              },
              {
                label: "Unit",
                name: "unit",
                placeholder: "Enter product unit",
              },
              {
                label: "Buying Price",
                name: "buyingPrice",
                placeholder: "Enter buying price",
              },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-gray-700 mb-1 text-sm font-medium">
                  {field.label}
                </label>
                <input
                  className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#009ED8] focus:border-transparent transition"
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required
                />
              </div>
            ))}
            <div>
              <label className="block text-gray-700 mb-1 text-sm font-medium">
                Date of Delivery
              </label>
              <input
                type="date"
                name="deliveryDate"
                value={form.deliveryDate}
                onChange={handleChange}
                className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm text-gray-400 outline-none focus:ring-2 focus:ring-[#009ED8] focus:border-transparent transition"
                required
              />
            </div>
            <div className="flex items-center ">
              <input
                type="checkbox"
                name="notify"
                checked={form.notify}
                onChange={handleChange}
                className="accent-[#009ED8] mr-2"
              />
              <label className="text-gray-700 text-sm">
                Notify on the date of delivery
              </label>
            </div>
          </div>
          <div className="flex  xs:flex-row justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full md:w-30 cursor-pointer xs:w-auto px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full xs:w-auto cursor-pointer md:w-30 px-4 py-2 text-sm rounded-md bg-[#009ED8] text-white hover:bg-[#007bb5] transition"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOrderModal;
