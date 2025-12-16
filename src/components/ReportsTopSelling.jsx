import React from "react";
const tableHeaders = [
  "Product ID",
  "Product",
  "Category",
  "Remaining Quantity",
  "Turn Over",
  "Increase By",
];

const topSellingData = [
  {
    name: "Surf Excel",
    id: 1,
    category: "Household",
    remaining: "12 Packet",
    turnover: 3000,
    increaseBy: 30,
  },
  {
    name: "Rin",
    id: 2,
    category: "Household",
    remaining: "32 Packet",
    turnover: 4347,
    increaseBy: 21,
  },
  {
    name: "Parle G",
    id: 3,
    category: "Snack",
    remaining: "10 Packet",
    turnover: 1995,
    increaseBy: 19,
  },
  {
    name: "Aashirvaad Atta",
    id: 4,
    category: "Cooking",
    remaining: "25 Kg",
    turnover: 12800,
    increaseBy: 40,
  },
  {
    name: "Fortune Oil",
    id: 5,
    category: "Cooking",
    remaining: "20 L",
    turnover: 5250,
    increaseBy: 35,
  },
  {
    name: "Tata Tea",
    id: 6,
    category: "Drink",
    remaining: "12 Packet",
    turnover: 9000,
    increaseBy: 50,
  },
  {
    name: "Good Day",
    id: 7,
    category: "Snack",
    remaining: "52 Packet",
    turnover: 2520,
    increaseBy: 28,
  },
  {
    name: "Maggie",
    id: 8,
    category: "Instant Food",
    remaining: "22 Packet",
    turnover: 2520,
    increaseBy: 42,
  },
  {
    name: "Colgate",
    id: 9,
    category: "Household",
    remaining: "72 Packet",
    turnover: 1875,
    increaseBy: 25,
  },
  {
    name: "Dettol",
    id: 10,
    category: "Household",
    remaining: "42 Bottel",
    turnover: 4180,
    increaseBy: 38,
  },
];

const ReportsTopSelling = () => {
  return (
    <>
      <div className="p-4">
        <div className="head flex justify-between items-center">
          <p className="font-medium mb-4 text-gray-600">Best Selling Product</p>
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
                  <td className="px-4 py-3 text-gray-700">{item.id}</td>

                  <td className="px-4 py-4 text-gray-700">{item.name}</td>
                  <td className="px-4 py-3 text-gray-700">{item.category}</td>
                  <td className="px-4 py-3 text-gray-700"> {item.remaining}</td>
                  <td className="px-4 py-3 text-gray-700">₹ {item.turnover}</td>
                  <td className="px-4 py-3 text-[#0ACF83]">
                    {item.increaseBy} %
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ReportsTopSelling;
