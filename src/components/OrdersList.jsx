import React, { useState } from "react";
import {
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const statusColors = {
  Delayed: "text-orange-500",
  Confirmed: "text-blue-600",
  "Out for delivery": "text-green-600",
  Returned: "text-gray-500",
};

const OrdersList = ({ orders }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  const totalPages = Math.ceil(orders.length / rowsPerPage);
  const currentRows = orders.slice(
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

  return (
    <div>
      <div className="overflow-auto rounded-xl">
        <table className="w-full text-sm text-left">
          <thead className="sticky top-0 text-sm text-gray-500">
            <tr>
              <th className="px-4 py-2 whitespace-nowrap">Product</th>
              <th className="px-4 py-2 whitespace-nowrap">Order Value</th>
              <th className="px-4 py-2 whitespace-nowrap">Quantity</th>
              <th className="px-4 py-2 whitespace-nowrap">Order ID</th>
              <th className="px-4 py-2 whitespace-nowrap">Expected Delivery</th>
              <th className="px-4 py-2 whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((order) => (
              <tr
                key={order.id}
                className="border-t border-gray-200 text-gray-600"
              >
                <td className="px-4 py-3">{order.product}</td>
                <td className="px-4 py-3">₹{order.value}</td>
                <td className="px-4 py-3">{order.quantity} Packets</td>
                <td className="px-4 py-3">{order.id}</td>
                <td className="px-4 py-3">{order.delivery}</td>
                <td
                  className={`px-4 py-3 font-semibold ${
                    statusColors[order.status] || "text-gray-700"
                  }`}
                >
                  {order.status}
                </td>
              </tr>
            ))}
            {!currentRows.length && (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-400">
                  No orders found.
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
  );
};

export default OrdersList;
