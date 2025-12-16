import React from "react";

const ReportsOverview = () => {
  const overviewTop = [
    { label: "Total Profit", value: "₹21,190", color: "text-gray-600" },
    { label: "Revenue", value: "₹18,300", color: "text-[#DBA362]" },
    { label: "Sales", value: "₹17,432", color: "text-[#845EBC]" },
  ];

  const overviewBottom = [
    { label: "Purchase Value", value: "₹21,190" },
    { label: "Sales value", value: "₹18,300" },
    { label: "MoM Profit", value: "₹17,432" },
    { label: "YoY Profit", value: "₹17,432" },
  ];

  const data = [
    { category: "Vegetable", turnover: 1200, increasedBy: "10%" },
    { category: "Fruit", turnover: 900, increasedBy: "5%" },
    { category: "Grain", turnover: 1500, increasedBy: "12%" },
  ];

  return (
    <>
      <div className="md:flex gap-4 lg:h-[200px]">
        <div className="Overview bg-white md:w-[50%] px-4 py-2 rounded-xl mt-2 md:mt-0">
          <p className="font-medium text-gray-600 mb-2">Overview</p>
          <div className="content h-[80%] text-sm">
            <div className="h-[50%] flex items-center justify-evenly text-gray-500">
              {overviewTop.map((item, index) => (
                <div className="text-center w-[30%]" key={index}>
                  <p>{item.value}</p>
                  <p className={item.color}>{item.label}</p>
                </div>
              ))}
            </div>

            <div className="border-b border-gray-300 my-1"></div>

            <div className="h-[50%] flex  items-center justify-evenly text-gray-500">
              {overviewBottom.map((item, index) => (
                <div className="text-center  mb-2" key={index}>
                  <p>{item.value}</p>
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="best_Selling bg-white md:w-[50%] px-4 py-2 rounded-xl mt-4 md:mt-0">
          <p className="font-medium text-gray-600 mb-2">
            Best Selling Category
          </p>
          <div className="table w-full h-[75%] ">
            <table className="w-full ">
              <thead>
                <tr className=" text-sm text-gray-600">
                  <th className="text-left px-4 py-2">Category</th>
                  <th className="text-left px-4 py-2">Turn Over</th>
                  <th className="text-left px-4 py-2">Increased By</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index} className="text-gray-500 text-sm border-t border-gray-200">
                    <td className="px-4 py-2">{item.category}</td>
                    <td className="px-4 py-2">{item.turnover}</td>
                    <td className="px-4 py-2 text-green-500">
                      {item.increasedBy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReportsOverview;
