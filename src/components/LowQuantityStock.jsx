import React from "react";
import product1 from "../assets/product1.svg";
import product2 from "../assets/product2.svg";

const products = [
  {
    id: 1,
    name: "Tata Salt",
    quantity: 10,
    status: "Low",
    image: product1,
  },
  {
    id: 2,
    name: "Lays",
    quantity: 50,
    status: "Low",
    image: product2,
  },
  {
    id: 3,
    name: "Tata Salt",
    quantity: 5,
    status: "Low",
    image: product1,
  },
  {
    id: 3,
    name: "Lays",
    quantity: 50,
    status: "Low",
    image: product2,
  },
  {
    id: 4,
    name: "Tata Salt",
    quantity: 5,
    status: "Low",
    image: product1,
  },
];
const LowQuantityStock = () => {
  return (
    <>
      <div className="">
        <div className="flex justify-between items-center">
          <p className="font-medium mb-4 text-gray-600">Low Quantity Stock</p>
          <p className="font-medium mb-4 text-[#009ED8] cursor-pointer hover:underline">
            See All
          </p>
        </div>
        <div className="content h-[330px] overflow-auto">
          <div className="space-y-4 ">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between bg-white p-3 rounded "
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 overflow-hidden rounded">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-sm space-y-1">
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-gray-600">
                      Remaining Quantity: <span>{product.quantity}</span> Packet
                    </p>
                  </div>
                </div>

                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.status === "Low"
                        ? "bg-red-200 text-red-600"
                        : "bg-yellow-200 text-yellow-700"
                    }`}
                  >
                    {product.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default LowQuantityStock;
