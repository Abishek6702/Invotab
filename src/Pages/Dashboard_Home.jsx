import React from "react";
import Sales_Overview from "../components/Sales_Overview";
import Purchase_Overview from "../components/Purchase_Overview";
import SalesBarChart from "../components/SalesBarChart ";
import OrderSummaryChart from "../components/OrderSummaryChart ";
import TopSellingStock from "../components/TopSellingStock";
import LowQuantityStock from "../components/LowQuantityStock";


const Dashboard_Home = () => {
  return (
    <>
      <div className="px-4 space-y-4">
        <Sales_Overview />
        <Purchase_Overview />
        <div className="graph_container  lg:flex gap-4 space-y-2">
          <div className="bargraph  lg:w-[50%] bg-white rounded-xl p-4">
            <SalesBarChart />
          </div>
          <div className="bargraph lg:w-[50%] bg-white rounded-xl p-4">
            <OrderSummaryChart />
          </div>
        </div>
        <div className="stock_container lg:flex gap-4 space-y-4">
          <div className="top_stock md:w-[100%] lg:w-[60%] h-100 bg-white p-4 rounded-xl">
            <TopSellingStock/>
          </div>
          <div className="low_indemand md:w-[100%] lg:w-[40%] h-100 bg-white p-4 rounded-xl">
            <LowQuantityStock/>
          </div>
        </div>
      
      </div>
    </>
  );
};

export default Dashboard_Home;
