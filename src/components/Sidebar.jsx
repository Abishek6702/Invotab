import React, { useEffect, useState } from "react";
import logo from "../assets/Logo_Main.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BaggageClaim,
  ChartColumn,
  CircleUser,
  Package,
  House,
  LogOut,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 768);

  const handleResize = () => {
    const width = window.innerWidth;
    setIsLargeScreen(width >= 768);
    if (width >= 768) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const handleLogout = () => {
      localStorage.removeItem("token");
    toast.success("Logout Sucessful");
    navigate("/");
  };

  const navItems = [
    { path: "/dashboard/home", label: "Dashboard", icon: <House size={20} /> },
    {
      path: "/dashboard/inventory",
      label: "Inventory",
      icon: <BaggageClaim size={20} />,
    },
    {
      path: "/dashboard/reports",
      label: "Reports",
      icon: <ChartColumn size={20} />,
    },
    {
      path: "/dashboard/suppliers",
      label: "Suppliers",
      icon: <CircleUser size={20} />,
    },
    { path: "/dashboard/orders", label: "Orders", icon: <Package size={20} /> },
  ];

  // const bottomItems = [
  //   {
  //     path: "/dashboard/settings",
  //     label: "Settings",
  //     icon: <Settings size={20} />,
  //   },
  // ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {!isLargeScreen && !isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden fixed top-2 left-5 z-[60] bg-white p-2 rounded shadow"
        >
          <Menu size={24} />
        </button>
      )}

      {(isLargeScreen || isOpen) && (
        <div
          className={`fixed md:static h-full bg-white rounded-r-xl shadow-md z-40 transition-all duration-300 ${
            isLargeScreen ? "w-[20%]" : "w-64"
          }`}
        >
          <div className="flex flex-col h-full p-4">
            <div className="logo_container mb-6 flex items-center justify-start gap-2">
              <img src={logo} className="w-10 shrink-0" alt="Logo" />
              {isOpen && (
                <p className="text-xl font-semibold text-[#009ED8]">
                  INVO<span className="text-[#0ACF83]">TAB</span>
                </p>
              )}
            </div>

            <div className="flex-grow">
              <div className="space-y-4">
                {navItems.map(({ path, label, icon }) => (
                  <Link
                    to={path}
                    key={path}
                    onClick={() => !isLargeScreen && setIsOpen(false)}
                    className={`flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors ${
                      isActive(path)
                        ? "bg-[#E6F7FF] text-[#009ED8] font-semibold"
                        : "hover:bg-gray-100 text-gray-600"
                    }`}
                  >
                    {icon}
                    {isOpen && <span>{label}</span>}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4 mt-4">
              {/* {bottomItems.map(({ path, label, icon }) => {
                const activeClass = isActive(path)
                  ? "bg-[#E6F7FF] text-[#009ED8] font-semibold"
                  : "hover:bg-gray-100 text-gray-600";

                return (
                  <Link
                    to={path}
                    key={path}
                    onClick={() => !isLargeScreen && setIsOpen(false)}
                    className={`flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors ${activeClass}`}
                  >
                    {icon}
                    {isOpen && <span>{label}</span>}
                  </Link>
                );
              })} */}

              <button
                className=" w-full flex items-center gap-3 p-2 hover:font-bold rounded-md cursor-pointer hover:bg-red-500 text-gray-600 hover:text-white "
                onClick={handleLogout}
              >
                <LogOut size={20} /> Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
