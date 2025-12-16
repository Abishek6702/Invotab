import React from "react";
const tableHeaders = ["Name", "Sold Quantity", "Remaining Quantity", "Price"];

const topSellingData = [
  { id: 1, name: "Surf Excel", sold: 30, remaining: 12, price: 100 },
  { id: 2, name: "Rin", sold: 21, remaining: 15, price: 207 },
  { id: 3, name: "Parle G", sold: 19, remaining: 17, price: 105 },
  { id: 4, name: "Aashirvaad Atta", sold: 40, remaining: 25, price: 320 },
  { id: 5, name: "Fortune Oil", sold: 35, remaining: 10, price: 150 },
  { id: 6, name: "Tata Tea", sold: 50, remaining: 8, price: 180 },
  { id: 7, name: "Good Day", sold: 28, remaining: 20, price: 90 },
  { id: 8, name: "Maggie", sold: 42, remaining: 30, price: 60 },
  { id: 9, name: "Colgate", sold: 25, remaining: 18, price: 75 },
  { id: 10, name: "Dettol", sold: 38, remaining: 6, price: 110 },
];

const TopSellingStock = () => {
  return (
    <>
      <div className="">
        <div className="head flex items-center justify-between">
          <p className="font-medium mb-4 text-gray-600">Top Selling Stock</p>
          <p className="font-medium mb-4 text-[#009ED8] cursor-pointer hover:underline">
            See All
          </p>
        </div>
        <div className="content  h-[330px] overflow-auto rounded-md">
          <table className="min-w-full text-sm text-center">
            <thead className=" bg-gray-100 sticky top-0">
              <tr>
                {tableHeaders.map((header, index) => (
                  <th
                    key={index}
                    className="px-4 py-2 font-medium text-gray-500"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white ">
              {topSellingData.map((item) => (
                <tr key={item.id} className="border-b border-gray-300">
                  <td className="px-4 py-4 text-gray-700">{item.name}</td>
                  <td className="px-4 py-3 text-gray-700">{item.sold}</td>
                  <td className="px-4 py-3 text-gray-700">{item.remaining}</td>
                  <td className="px-4 py-3 text-gray-700">₹ {item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TopSellingStock;
