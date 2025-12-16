import { Bell, CalendarDays, Menu, Search } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onHamburgerClick }) => {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className="w-[98%] m-auto bg-white  px-4 py-2  relative z-50 rounded-xl shadow-sm ">
      <div className="flex items-center justify-between">
        <div className="hidden sm:block w-full sm:w-[90%] lg:w-[40%] relative">
          <input
            type="text"
            placeholder="Search Product, Supplier, Order"
            className="w-full border border-gray-300 rounded-xl py-2 pl-10 pr-4 outline-none text-gray-700"
          />
          <Search
            size={18}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
        </div>
        <div className="flex w-full justify-end items-center gap-4">
          <div className="md:hidden mt-1">
            <button onClick={() => setShowSearch(!showSearch)}>
              <Search className="text-gray-500" />
            </button>
          </div>
          <div className="relative cursor-pointer">
            <CalendarDays className="text-gray-500 md:mr-2 " />
            <span className="absolute bottom-3 right-0 md:right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              1
            </span>
          </div>
          <div className="relative cursor-pointer">
            <Bell className="text-gray-500 md:mr-2 " />
            <span className="absolute bottom-3 right-0 md:right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              1
            </span>
          </div>

          <div
            className="cursor-pointer"
            onClick={() => navigate("/dashboard/profile")} 
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ48JWGkSOWJegd_jiLj6C5cz-Ityd6OMLR-w&s"
              className="w-10 h-10 rounded-full object-cover border border-gray-300"
              alt="avatar"
            />
          </div>
        </div>
      </div>

      {showSearch && (
        <div className="absolute right-4 top-14 w-72 bg-white rounded-xl shadow-md p-2 z-50 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full border border-gray-300 rounded-xl py-2 pl-10 pr-4 outline-none text-gray-700"
            />
            <Search
              size={18}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
