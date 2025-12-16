import React, { useState, useRef } from "react";
import { User, X } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const initialForm = {
  supplierName: "",
  product: "",
  category: "",
  buyingPrice: "",
  contactNumber: "",
  email: "",
  type: "Taking return",
  image: null,
};

const categories = ["Electronics", "Groceries", "Clothing", "Other"];

const AddSupplierModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef();

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!form.supplierName.trim())
      newErrors.supplierName = "Supplier Name is required";
    if (!form.product.trim()) newErrors.product = "Product is required";
    if (!form.category) newErrors.category = "Category is required";
    if (
      !form.buyingPrice ||
      isNaN(form.buyingPrice) ||
      Number(form.buyingPrice) <= 0
    )
      newErrors.buyingPrice = "Valid Buying Price is required";
    if (!form.contactNumber.trim())
      newErrors.contactNumber = "Contact Number is required";
    if (!form.type) newErrors.type = "Type is required";
     if (!form.email.trim()) {
    newErrors.email = "Email is required";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email address";
    }
  }
    if (!form.image) newErrors.image = "Product image is required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (type) => {
    setForm((prev) => ({ ...prev, type }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setForm((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    } else if (file) {
      setErrors((prev) => ({ ...prev, image: "Only image files allowed" }));
    }
  };

  const handleImageRemove = () => {
    setForm((prev) => ({ ...prev, image: null }));
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const formData = new FormData();
        formData.append("name", form.supplierName);
        formData.append("product", form.product);
        formData.append("category", form.category);
        formData.append("buyingPrice", form.buyingPrice);
        formData.append("contactNumber", form.contactNumber);
        formData.append("email", form.email);
        formData.append(
          "type",
          form.type === "Taking return" ? "taking return" : "no return"
        );
        formData.append("image", form.image);

        const token = localStorage.getItem("token"); // if your API needs auth

        const response = await axios.post(
          `${import.meta.env.VITE_API_BASE_URI}/api/suppliers`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`, // if protected route
            },
          }
        );

        console.log("Supplier created:", response.data);
        toast.success("Supplier added successfully!");
        setTimeout(() => {
          setForm(initialForm);
          setImagePreview(null);
          onClose();
        }, 1200);
      } catch (error) {
        console.error("Error adding supplier:", error);
        toast.error(error?.response?.data?.message || "Failed to add supplier");
      }
    } else {
      toast.error("Please fix the errors in the form.");
    }
  };

  return (
    <div className="fixed inset-0  z-50 bg-black/30 flex justify-center items-center px-2 py-4 overflow-auto">
      <div className="bg-white p-4 md:p-6 rounded-md w-full max-w-lg md:max-w-2xl lg:max-w-2xl xl:max-w-xl shadow-lg mt-64 md:mt-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-600">New Supplier</h3>
          <X
            className="bg-gray-200 rounded-full text-gray-600  p-1 w-8 h-8 cursor-pointer"
            onClick={onClose}
          />
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Image Upload */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="w-24 h-24 border-2 border-dashed border-gray-400 rounded-full flex items-center justify-center relative">
              {imagePreview ? (
                <>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="object-cover w-full h-full p-0.5 rounded-full"
                  />
                  <button
                    type="button"
                    onClick={handleImageRemove}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs"
                    title="Remove"
                  >
                    <X size={14} />
                  </button>
                </>
              ) : (
                <span className="text-gray-400 text-sm">
                  <User className="w-20 h-20" />
                </span>
              )}
            </div>
            <div className="text-gray-400 text-sm text-center">
              Drag image here
              <br />
              or
              <br />
              <label className="text-[#009ED8] cursor-pointer">
                Browse image
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
              {errors.image && (
                <div className="text-red-500 text-xs mt-1">{errors.image}</div>
              )}
            </div>
          </div>
          {/* Supplier Name */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <label
              htmlFor="supplierName"
              className="block text-md text-gray-600 md:w-1/3"
            >
              Supplier Name
            </label>
            <input
              id="supplierName"
              type="text"
              name="supplierName"
              value={form.supplierName}
              onChange={handleChange}
              className={`border border-gray-300 rounded p-2 outline-none flex-1 ${
                errors.supplierName && "border-red-500"
              }`}
              placeholder="Enter supplier name"
            />
          </div>
          {errors.supplierName && (
            <div className="text-xs text-red-500 mb-2">
              {errors.supplierName}
            </div>
          )}
          {/* Product */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <label
              htmlFor="product"
              className="block text-md text-gray-600 md:w-1/3"
            >
              Product
            </label>
            <input
              id="product"
              type="text"
              name="product"
              value={form.product}
              onChange={handleChange}
              className={`border border-gray-300 rounded p-2 outline-none flex-1 ${
                errors.product && "border-red-500"
              }`}
              placeholder="Enter product"
            />
          </div>
          {errors.product && (
            <div className="text-xs text-red-500 mb-2">{errors.product}</div>
          )}
          {/* Category */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <label
              htmlFor="category"
              className="block text-md text-gray-600 md:w-1/3"
            >
              Category
            </label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className={`border border-gray-300 rounded p-2 outline-none flex-1 ${
                errors.category && "border-red-500"
              }`}
            >
              <option value="">Select product category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          {errors.category && (
            <div className="text-xs text-red-500 mb-2">{errors.category}</div>
          )}
          {/* Buying Price */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <label
              htmlFor="buyingPrice"
              className="block text-md text-gray-600 md:w-1/3"
            >
              Buying Price
            </label>
            <input
              id="buyingPrice"
              type="number"
              name="buyingPrice"
              value={form.buyingPrice}
              onChange={handleChange}
              className={`border border-gray-300 rounded p-2 outline-none flex-1 ${
                errors.buyingPrice && "border-red-500"
              }`}
              placeholder="Enter buying price"
            />
          </div>
          {errors.buyingPrice && (
            <div className="text-xs text-red-500 mb-2">
              {errors.buyingPrice}
            </div>
          )}

          {/* Email */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <label
              htmlFor="email"
              className="block text-md text-gray-600 md:w-1/3"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`border border-gray-300 rounded p-2 outline-none flex-1 ${
                errors.email && "border-red-500"
              }`}
              placeholder="Enter email"
            />
          </div>
          {errors.email && (
            <div className="text-xs text-red-500 mb-2">
              {errors.email}
            </div>
          )}
          {/* Contact Number */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <label
              htmlFor="contactNumber"
              className="block text-md text-gray-600 md:w-1/3"
            >
              Contact Number
            </label>
            <input
              id="contactNumber"
              type="text"
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
              className={`border border-gray-300 rounded p-2 outline-none flex-1 ${
                errors.contactNumber && "border-red-500"
              }`}
              placeholder="Enter supplier contact number"
            />
          </div>
          {errors.contactNumber && (
            <div className="text-xs text-red-500 mb-2">
              {errors.contactNumber}
            </div>
          )}
          {/* Type (Radio Buttons) */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <label className="block text-sm text-gray-600 md:w-1/3">Type</label>
            <div className="flex gap-6 items-center flex-1">
              <label className="flex items-center gap-1 text-sm text-gray-700">
                <input
                  type="radio"
                  name="type"
                  value="Not taking return"
                  checked={form.type === "Not taking return"}
                  onChange={(e) => handleTypeChange(e.target.value)}
                  className="accent-[#009eda]"
                />
                No return
              </label>
              <label className="flex items-center gap-1 text-sm text-gray-700">
                <input
                  type="radio"
                  name="type"
                  value="Taking return"
                  checked={form.type === "Taking return"}
                  onChange={(e) => handleTypeChange(e.target.value)}
                  className="accent-[#009eda]"
                />
                Taking return
              </label>
            </div>
          </div>
          {errors.type && (
            <div className="text-xs text-red-500 mb-2">{errors.type}</div>
          )}
          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md font-semibold cursor-pointer"
            >
              Discard
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#009eda] text-white rounded-md font-semibold cursor-pointer"
            >
              Add Supplier
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSupplierModal;
