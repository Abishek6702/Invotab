import React, { useState } from "react";
import {
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SupplierTable = ({ suppliers }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const rowsPerPage = 6;

  const totalPages = Math.ceil(suppliers.length / rowsPerPage);
  const currentRows = suppliers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const getPageNumbers = () => {
    const maxPageButtons = 5;
    const pages = [];
    let start = Math.max(currentPage - 2, 1);
    let end = Math.min(start + maxPageButtons - 1, totalPages);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  // ✅ Checkbox Logic
  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      updated.has(id) ? updated.delete(id) : updated.add(id);
      return updated;
    });
  };

  const toggleSelectAll = () => {
    const currentIds = currentRows.map((supplier) => supplier.id);
    const allSelected = currentIds.every((id) => selectedIds.has(id));
    const updated = new Set(selectedIds);

    if (allSelected) {
      currentIds.forEach((id) => updated.delete(id));
    } else {
      currentIds.forEach((id) => updated.add(id));
    }
    setSelectedIds(updated);
  };

  const isAllSelected =
    currentRows.length > 0 &&
    currentRows.every((supplier) => selectedIds.has(supplier.id));

  return (
    <>
      <div className="">
        <div className="overflow-auto rounded-xl ">
          <table className="w-full text-sm text-left">
            <thead className=" sticky top-0 text-sm text-gray-500">
              <tr>
                <th className="px-4 py-2 whitespace-nowrap">
                  <input
                    type="checkbox"
                    onChange={toggleSelectAll}
                    checked={isAllSelected}
                    className="accent-[#009ED8] w-4 h-4"
                  />
                </th>
                <th className="px-4 py-2 whitespace-nowrap">Image</th>
                <th className="px-4 py-2 whitespace-nowrap">Supplier Name</th>
                <th className="px-4 py-2 whitespace-nowrap">Product</th>
                <th className="px-4 py-2 whitespace-nowrap">Contact Number</th>
                <th className="px-4 py-2 whitespace-nowrap">Email</th>
                <th className="px-4 py-2 whitespace-nowrap">Type</th>
                <th className="px-4 py-2 whitespace-nowrap">On the way</th>
              </tr>
            </thead>
            <tbody>
              {currentRows.map((supplier) => (
                <tr
                  key={supplier.id}
                  className="border-t border-gray-200 text-gray-600"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      className="accent-[#009ED8] w-4 h-4"
                      checked={selectedIds.has(supplier.id)}
                      onChange={() => toggleSelect(supplier.id)}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <img
                      src={`${import.meta.env.VITE_API_BASE_URI}/${supplier.image.replace(
                        /\\/g,
                        "/"
                      )}`}
                      alt={supplier.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </td>
                  <td className="px-4 py-3">{supplier.name}</td>
                  <td className="px-4 py-3">{supplier.product}</td>
                  <td className="px-4 py-3">{supplier.contactNumber}</td>
                  <td className="px-4 py-3">{supplier.email}</td>
                  <td
                    className={`px-4 py-3 font-semibold ${
                      supplier.type === "Not Taking Return"
                        ? "text-red-600"
                        : supplier.type === "taking return"
                        ? "text-green-500"
                        : "text-gray-500"
                    }`}
                  >
                    {supplier.type}
                  </td>
                  <td className="px-4 py-3">{supplier.onTheWay}</td>
                </tr>
              ))}
              {!currentRows.length && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-gray-400">
                    No suppliers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination flex justify-end items-center gap-2 mt-4 select-none text-gray-600">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="btn-pagination"
          >
            <ChevronsLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="btn-pagination"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          {getPageNumbers().map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num)}
              className={`w-8 h-8 rounded-xl border flex items-center justify-center text-sm font-medium ${
                currentPage === num
                  ? "bg-[#009ED8] text-white border-[#009ED8]"
                  : "text-gray-700 border-gray-300"
              }`}
            >
              {num}
            </button>
          ))}
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="btn-pagination"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="btn-pagination"
          >
            <ChevronsRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </>
  );
};

export default SupplierTable;
