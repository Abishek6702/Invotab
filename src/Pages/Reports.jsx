import React from "react";
import ReportsOverview from "../components/ReportsOverview";
import ReportsRevenueGraph from "../components/ReportsRevenueGraph";
import ReportsTopSelling from "../components/ReportsTopSelling";

const Reports = () => {
  return (
    <>
      <div className=" space-y-4 ">
        <div className="">
          <ReportsOverview />
        </div>
        <div className=" rounded-xl bg-white">
          <ReportsRevenueGraph />
        </div>
        <div className="h-[300px] rounded-xl bg-white">
          <ReportsTopSelling/>
        </div>
      </div>
    </>
  );
};

export default Reports;
