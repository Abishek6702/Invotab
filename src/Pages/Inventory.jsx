import React from "react";
import OverallInventory from "../components/OverallInventory";
import Products from "../components/Products";

const Inventory = () => {
  return (
    <>
      <div className=" space-y-4 ">
        <div className="cards p-2 bg-white lg:h-[160px] rounded-xl">
          <OverallInventory />
        </div>
        <div className=" details p-2 bg-white  rounded-xl">
          <Products />
        </div>
      </div>
    </>
  );
};

export default Inventory;
