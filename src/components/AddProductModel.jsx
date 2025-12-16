import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { X } from "lucide-react";

const AddProductModal = ({ isOpen, onClose, onAdd, suppliers }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();
    console.log("suppliers",suppliers)
  

  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const imageFile = watch("image");

  useEffect(() => {
    if (imageFile && imageFile[0]) {
      const file = imageFile[0];
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }, [imageFile]);

  const onSubmit = async (data) => {
    setSubmitting(true);

    // Prepare form data for file upload
    const formData = new FormData();
    formData.append("name", data.productName);
    formData.append("productId", data.productId);
    formData.append("category", data.category);
    formData.append("buyingPrice", data.buyingPrice);
    formData.append("quantity", data.quantity);
    formData.append("unit", data.unit);
    formData.append("expiryDate", data.expiryDate);
    formData.append("thresholdValue", data.thresholdValue);
    formData.append("supplier", data.supplier);

    if (data.image && data.image[0]) {
      formData.append("image", data.image[0]);
    }

    try {
      await onAdd(formData); // expect a promise from parent handler
      reset();
      setImagePreview(null);
      onClose();
    } catch (error) {
      // Error feedback if onAdd throws
      alert(error?.message || "Error adding product.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 tint overflow-y-auto bg-black bg-opacity-40"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-8 md:w-[60%] relative mt-20 md:mt-0"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-medium text-xl mb-4 text-gray-600 flex justify-between items-center">
          New Product
          <X className="cursor-pointer" onClick={onClose} />
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
          <div className="img_preview flex items-center mb-4 gap-6 justify-center">
            <div className="w-24 h-24 border-2 border-dashed border-gray-400 rounded-xl flex">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="object-cover w-full h-full p-0.5"
                />
              ) : null}
            </div>
            {errors.image && (
              <span className="text-red-500 text-xs">{errors.image.message}</span>
            )}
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
                  {...register("image", {
                    required: "Product image is required",
                    validate: {
                      fileType: (files) =>
                        files && files[0] && files[0].type.startsWith("image/")
                          ? true
                          : "Only image files allowed",
                    },
                  })}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="product_list grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <div className="mb-2 w-full text-gray-600">
              <label>Product Name</label>
              <input
                type="text"
                placeholder="Enter product name"
                {...register("productName", {
                  required: "Product Name is required",
                })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.productName && (
                <span className="text-red-500 text-xs">{errors.productName.message}</span>
              )}
            </div>

            <div className="mb-2 w-full text-gray-600">
              <label>Product ID</label>
              <input
                type="text"
                placeholder="Enter product ID"
                {...register("productId", {
                  required: "Product ID is required",
                })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.productId && (
                <span className="text-red-500 text-xs">{errors.productId.message}</span>
              )}
            </div>
            <div className="mb-2 w-full text-gray-600">
            <label>Supplier</label>
            <select
              {...register("supplier", { required: "Supplier is required" })}
              className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              defaultValue=""
            >
              <option value="" disabled>
                Select supplier
              </option>
              {suppliers.map((supplier) => (
                <option key={supplier._id} value={supplier._id}>
                  {supplier.name}
                </option>
              ))}
            </select>
            {errors.supplier && (
              <span className="text-red-500 text-xs">{errors.supplier.message}</span>
            )}
          </div>

            <div className="mb-2 w-full text-gray-600">
              <label>Category</label>
              <input
                type="text"
                placeholder="Enter Category"
                {...register("category", { required: "Category is required" })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.category && (
                <span className="text-red-500 text-xs">{errors.category.message}</span>
              )}
            </div>

            <div className="mb-2 w-full text-gray-600">
              <label>Buying Price</label>
              <input
                type="number"
                placeholder="Enter buying price"
                {...register("buyingPrice", {
                  required: "Buying Price is required",
                  min: 0,
                })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.buyingPrice && (
                <span className="text-red-500 text-xs">{errors.buyingPrice.message}</span>
              )}
            </div>

            <div className="mb-2 w-full text-gray-600">
              <label>Quantity</label>
              <input
                type="number"
                placeholder="Enter product quantity"
                {...register("quantity", {
                  required: "Quantity is required",
                  min: 1,
                })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.quantity && (
                <span className="text-red-500 text-xs">{errors.quantity.message}</span>
              )}
            </div>

            <div className="mb-2 w-full text-gray-600">
              <label>Unit</label>
              <input
                type="text"
                placeholder="Enter product unit"
                {...register("unit", { required: "Unit is required" })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.unit && (
                <span className="text-red-500 text-xs">{errors.unit.message}</span>
              )}
            </div>

            <div className="mb-2 w-full text-gray-600">
              <label>Expiry Date</label>
              <input
                type="date"
                placeholder="Enter expiry date"
                {...register("expiryDate", { required: "Expiry Date is required" })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.expiryDate && (
                <span className="text-red-500 text-xs">{errors.expiryDate.message}</span>
              )}
            </div>

            <div className="mb-2 w-full text-gray-600">
              <label>Threshold Value</label>
              <input
                type="number"
                placeholder="Enter threshold value"
                {...register("thresholdValue", {
                  required: "Threshold Value is required",
                  min: 0,
                })}
                className="border border-gray-300 rounded-md w-full px-3 py-2 mt-1 outline-none"
              />
              {errors.thresholdValue && (
                <span className="text-red-500 text-xs">{errors.thresholdValue.message}</span>
              )}
            </div>
          </div>

          <div className="buttons flex justify-between mt-6">
            <button
              type="button"
              className="border border-gray-300 text-gray-600 font-medium rounded-md px-4 py-2 cursor-pointer"
              onClick={() => {
                reset();
                setImagePreview(null);
                onClose();
              }}
              disabled={submitting}
            >
              Discard
            </button>
            <button
              type="submit"
              className="bg-[#009ED8] text-white font-medium rounded-md px-4 py-2 cursor-pointer"
              disabled={submitting}
            >
              {submitting ? "Adding..." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;
