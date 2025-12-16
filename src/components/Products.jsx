import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowDownToLine,
  ChevronLeft,
  ChevronRight,
  Plus,
  ChevronsRight,
  ChevronsLeft,
  Funnel,
} from "lucide-react";
import { toast } from "react-toastify";
import ProductFilterPanel from "./ProductFilterPannel";
import AddProductModal from "./AddProductModel";


const tableHeaders = [
  "Select",
  "Product",
  "Supplier",
  "Buying Price",
  "Quantity",
  "Threshold Value",
  "Expiry Date",
  "Availability",
];

const rowsPerPage = 5; // can move outside component

const Products = () => {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());

  const [searchText, setSearchText] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [expiryStart, setExpiryStart] = useState("");
  const [expiryEnd, setExpiryEnd] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("");
  const [category, setCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch products from backend
  const fetchProducts = () => {
    fetch(`${import.meta.env.VITE_API_BASE_URI}/api/products`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch(() => toast.error("Error loading products."));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch suppliers from backend
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URI}/api/suppliers`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch suppliers");
        return res.json();
      })
      .then((data) => setSuppliers(data))
      .catch(() => toast.error("Error loading suppliers."));
  }, []);

  // Filter products based on search/filter state
  const filteredData = useMemo(() => {
    return products.filter((item) => {
      if (searchText && !item.name.toLowerCase().includes(searchText.toLowerCase()))
        return false;

      if (priceMin && item.buyingPrice < parseFloat(priceMin)) return false;
      if (priceMax && item.buyingPrice > parseFloat(priceMax)) return false;

      if (expiryStart && new Date(item.expiryDate) < new Date(expiryStart)) return false;
      if (expiryEnd && new Date(item.expiryDate) > new Date(expiryEnd)) return false;

      if (availabilityFilter && item.availability !== availabilityFilter) return false;
      if (category && item.category !== category) return false;

      return true;
    });
  }, [products, searchText, priceMin, priceMax, expiryStart, expiryEnd, availabilityFilter, category]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);

  const maxPageButtons = 5;

  const getPageNumbers = () => {
    if (totalPages <= maxPageButtons) return [...Array(totalPages)].map((_, i) => i + 1);

    let startPage = Math.max(currentPage - 2, 1);
    let endPage = startPage + maxPageButtons - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = endPage - maxPageButtons + 1;
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) pages.push(i);
    return pages;
  };

  const handlePrevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const handlePageClick = (pageNum) => setCurrentPage(pageNum);

  const uniqueCategories = useMemo(() => {
    const categories = products.map((item) => item.category);
    return [...new Set(categories)];
  }, [products]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  const selectAllVisible = () => {
    const allIds = currentRows.map((item) => item._id);
    setSelectedIds(new Set(allIds));
  };

  const deselectAll = () => setSelectedIds(new Set());

  const isAllSelected = currentRows.length > 0 && currentRows.every((item) => selectedIds.has(item._id));

  // Reset to page 1 on filter/search changes
  useEffect(() => setCurrentPage(1), [
    searchText,
    priceMin,
    priceMax,
    expiryStart,
    expiryEnd,
    availabilityFilter,
    category,
  ]);

  return (
    <div className="p-4 max-w-5xl mx-auto relative">
      <div className="title mb-4 flex items-center">
        <p className="font-medium text-gray-600">Products</p>
        <div className="flex gap-2 ml-auto font-semibold items-center">
          <button
            onClick={() => setShowFilterPanel(true)}
            className="border border-gray-300 text-gray-500 rounded-md px-4 py-2 text-sm cursor-pointer flex items-center gap-1"
            aria-label="Filter products"
          >
            <Funnel className="w-5 h-5" />
            <p className="hidden md:block">Filter</p>
          </button>
          <button
            onClick={() => setShowAddProductModal(true)}
            className="bg-[#009ED8] text-white rounded-md px-4 py-2 text-sm cursor-pointer flex items-center gap-1"
            aria-label="Add product"
          >
            <Plus className="w-5 h-5 " />
            <p className="hidden md:block">Add Product</p>
          </button>
          <button
            className="bg-[#0ACF83] text-white border border-gray-300 rounded-md px-4 py-2 text-sm cursor-pointer flex items-center gap-2"
            aria-label="Download products"
          >
            <ArrowDownToLine className=" w-5 h-5" />
            <p className="hidden md:block"> Download</p>
          </button>
        </div>
      </div>

      <AddProductModal
        isOpen={showAddProductModal}
        onClose={() => setShowAddProductModal(false)}
        suppliers={suppliers}
        onAdd={async (formData) => {
          // Post new product to backend
          try {
            const res = await fetch(`${import.meta.env.VITE_API_BASE_URI}/api/products`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
              body: formData,
            });

            if (!res.ok) throw new Error("Failed to add product");
            const newProduct = await res.json();
            toast.success("Product Added Successfully");
            // Refresh product list
            fetchProducts();
          } catch (error) {
            toast.error(error.message || "Error adding product");
            throw error;
          }
        }}
      />

      <ProductFilterPanel
        showFilterPanel={showFilterPanel}
        setShowFilterPanel={setShowFilterPanel}
        searchText={searchText}
        setSearchText={setSearchText}
        priceMin={priceMin}
        setPriceMin={setPriceMin}
        priceMax={priceMax}
        setPriceMax={setPriceMax}
        expiryStart={expiryStart}
        setExpiryStart={setExpiryStart}
        expiryEnd={expiryEnd}
        setExpiryEnd={setExpiryEnd}
        availabilityFilter={availabilityFilter}
        setAvailabilityFilter={setAvailabilityFilter}
        Category={category}
        setCategory={setCategory}
        categoryList={uniqueCategories}
      />

      <div className="product_table overflow-auto w-full rounded-xl">
        <table className="w-full text-sm text-center">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="px-4 py-2 font-medium text-gray-500 whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={() => (isAllSelected ? deselectAll() : selectAllVisible())}
                  className="w-4 h-4 accent-[#009ED8] cursor-pointer"
                  aria-label="Select All Products"
                />
              </th>
              {tableHeaders.slice(1).map((header, index) => (
                <th key={index} className="px-4 py-2 font-medium text-gray-500 whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white rounded-xl">
            {currentRows.length === 0 ? (
              <tr>
                <td colSpan={tableHeaders.length} className="py-6 text-gray-500">
                  No matching products found.
                </td>
              </tr>
            ) : (
              currentRows.map((item) => (
                <tr key={item._id} className="border-b border-gray-300">
                  <td className="px-4 py-4 text-gray-700 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(item._id)}
                      onChange={() => toggleSelect(item._id)}
                      className="w-4 h-4 accent-[#009ED8] cursor-pointer"
                      aria-label={`Select product ${item.name}`}
                    />
                  </td>
                  <td className="px-4 py-4 text-gray-700 whitespace-nowrap">{item.name}</td>
                  <td className="px-4 py-4 text-gray-700 whitespace-nowrap">
                    {item.supplier?.name || "-"}
                  </td>
                  <td className="px-4 py-3 text-gray-700 whitespace-nowrap">₹{item.buyingPrice}</td>
                  <td className="px-4 py-3 text-gray-700 whitespace-nowrap">{item.quantity} {item.unit}</td>
                  <td className="px-4 py-3 text-gray-700 whitespace-nowrap">{item.thresholdValue}</td>
                  <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                    {new Date(item.expiryDate).toLocaleDateString()}
                  </td>
                  <td
                    className={`px-4 py-3 font-semibold ${
                      item.availability?.toLowerCase() === "in stock"
                        ? "text-green-500"
                        : item.availability?.toLowerCase() === "low stock"
                        ? "text-yellow-600"
                        : item.availability?.toLowerCase() === "out of stock"
                        ? "text-red-600"
                        : ""
                    }`}
                  >
                    {item.availability || "-"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Buttons */}
      <div className="pagination flex justify-end items-center gap-2 mt-6 select-none">
        <button
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
          className={`flex items-center justify-center w-8 h-8 rounded-xl border transition-colors duration-200 ${
            currentPage === 1
              ? "text-gray-500 border-gray-300 cursor-not-allowed"
              : "text-[#009ED8] border-[#009ED8] cursor-pointer"
          }`}
          aria-label="First Page"
        >
          <ChevronsLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className={`flex items-center justify-center w-8 h-8 rounded-xl border transition-colors duration-200 ${
            currentPage === 1
              ? "text-gray-400 border-gray-300 cursor-not-allowed"
              : "text-[#009ED8] border-[#009ED8] cursor-pointer"
          }`}
          aria-label="Previous Page"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {getPageNumbers().map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => handlePageClick(pageNum)}
            className={`w-8 h-8 rounded-xl border flex items-center justify-center text-sm font-medium transition-colors duration-200 ${
              currentPage === pageNum
                ? "bg-[#009ED8] text-white border-[#009ED8] shadow-md cursor-not-allowed"
                : "text-gray-700 border-gray-300 cursor-pointer"
            }`}
            aria-current={currentPage === pageNum ? "page" : undefined}
          >
            {pageNum}
          </button>
        ))}

        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className={`flex items-center justify-center w-8 h-8 rounded-xl border transition-colors duration-200 ${
            currentPage === totalPages
              ? "text-gray-400 border-gray-300 cursor-not-allowed"
              : "text-[#009ED8] border-[#009ED8] cursor-pointer"
          }`}
          aria-label="Next Page"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <button
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
          className={`flex items-center justify-center w-8 h-8 rounded-xl border transition-colors duration-200 ${
            currentPage === totalPages
              ? "text-gray-400 border-gray-300 cursor-not-allowed"
              : "text-[#009ED8] border-[#009ED8] cursor-pointer"
          }`}
          aria-label="Last Page"
        >
          <ChevronsRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Products;
