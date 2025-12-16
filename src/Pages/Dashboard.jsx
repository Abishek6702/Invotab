import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
     
      <Sidebar />

  
      <div className="flex-1 flex flex-col min-w-0">

        <div className="sticky top-0 z-40">
          <Navbar />
        </div>

        <div className="flex-1 overflow-y-auto p-2 md:p-4">
          <div className="main_container w-full md:w-[98%] mx-auto rounded-xl">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
