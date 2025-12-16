import React from "react";

const OverallOrders = ({ data }) => (
  <>
    <div className="grid grid-cols-4 gap-6 p-6 bg-white rounded-lg shadow mb-4 text-gray-700">
      <div>
        <div className="text-blue-600 font-semibold">Total Orders</div>
        <div className="text-2xl font-bold ">{data.totalOrders}</div>
        <div className="text-gray-500 text-sm">Last 7 days</div>
      </div>
      <div>
        <div className="text-orange-500 font-semibold">Total Received</div>
        <div className="text-2xl font-bold">{data.totalReceived.count}</div>
        <div className="text-gray-500 text-sm">
          ₹{data.totalReceived.revenue} Revenue
        </div>
      </div>
      <div>
        <div className="text-purple-600 font-semibold">Total Returned</div>
        <div className="text-2xl font-bold">{data.totalReturned.count}</div>
        <div className="text-gray-500 text-sm">
          ₹{data.totalReturned.cost} Cost
        </div>
      </div>
      <div>
        <div className="text-red-500 font-semibold">On the way</div>
        <div className="text-2xl font-bold">{data.onTheWay.count}</div>
        <div className="text-gray-500 text-sm">₹{data.onTheWay.cost} Cost</div>
      </div>
    </div>
  </>
);

export default OverallOrders;
