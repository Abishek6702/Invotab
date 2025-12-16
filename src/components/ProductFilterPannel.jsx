import React from "react";
import { X, Funnel } from "lucide-react";

const ProductFilterPanel = ({
  showFilterPanel,
  setShowFilterPanel,
  searchText,
  setSearchText,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  expiryStart,
  setExpiryStart,
  expiryEnd,
  setExpiryEnd,
  availabilityFilter,
  setAvailabilityFilter,
  category,
  setCategory,
  categoryList,
}) => {
  return (
    <>
      {showFilterPanel && (
        <div
          onClick={() => setShowFilterPanel(false)}
          className="fixed inset-0 tint bg-opacity-40 z-40"
        ></div>
      )}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out flex flex-col p-6 ${
          showFilterPanel ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-medium text-gray-600">Filters</h2>
          <button
            onClick={() => setShowFilterPanel(false)}
            className="text-gray-500 "
            aria-label="Close Filters"
          >
            <X className="w-5 h-5 cursor-pointer" />
          </button>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto flex-grow">
          <div>
            <label className="block text-gray-500  text-sm">
              Search Product
            </label>
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by name"
              className="border border-gray-300 outline-none rounded-md px-3 py-2 text-sm w-full placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-500  text-sm">
              Price Min (₹)
            </label>
            <input
              type="number"
              min="0"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              placeholder="Min"
              className="border border-gray-300 outline-none rounded-md px-3 py-2 text-sm w-full placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-500 text-sm">Price Max (₹)</label>
            <input
              type="number"
              min="0"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              placeholder="Max"
              className="border border-gray-300 outline-none rounded-md px-3 py-2 text-sm w-full placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-500  text-sm">Expiry From</label>
            <input
              type="date"
              value={expiryStart}
              onChange={(e) => setExpiryStart(e.target.value)}
              className="border border-gray-300 outline-none rounded-md px-3 py-2 text-sm w-full"
            />
          </div>

          <div>
            <label className="block text-gray-500  text-sm">Expiry To</label>
            <input
              type="date"
              value={expiryEnd}
              onChange={(e) => setExpiryEnd(e.target.value)}
              className="border border-gray-300 outline-none rounded-md px-3 py-2 text-sm w-full"
            />
          </div>

          <div>
            <label className="block text-gray-500  text-sm">Availability</label>
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="border border-gray-300 outline-none rounded-md px-3 py-2 text-sm w-full"
            >
              <option value="">All</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-500  text-sm">Category</label>
            <select
              id="categoryFilter"
              value={categoryList}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-300 outline-none rounded-md px-3 py-2 text-sm w-full"
            >
              <option value="">All</option>
              {categoryList.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-between gap-4">
          <button
            onClick={() => {
              setSearchText("");
              setPriceMin("");
              setPriceMax("");
              setExpiryStart("");
              setExpiryEnd("");
              setAvailabilityFilter("");
              setCategory("");
              setShowFilterPanel(false);
            }}
            className="flex-1 cursor-pointer border border-gray-300 flex items-center justify-center px-4 py-2 rounded-md text-sm "
          >
            <X className="w-4 mr-2" />
            Clear
          </button>
          <button
            onClick={() => setShowFilterPanel(false)}
            className="flex-1 cursor-pointer bg-[#009ED8] text-white rounded-md px-4 py-2 text-sm "
          >
            Apply
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductFilterPanel;
