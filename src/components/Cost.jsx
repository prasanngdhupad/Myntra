import React from "react";
import { useSelector } from "react-redux";
import { FaIndianRupeeSign } from "react-icons/fa6";

function Cost({ list }) {
  const totalItems = useSelector((state) => state.myntra.addedItems);
  let actualAmount = 0;
  let actualPrice = 0;
  let Convenience_Fee = 10;
  let totalAmount = 0;
  list.map((item) => {
    actualAmount += Number(item.price) * item.quantity;
    actualPrice += Number(item.actualPrice);
  });
  totalAmount = actualAmount + Convenience_Fee;
  return (
    <div className="w-full px-5 font-medium">
      <span>PRICE DETAILS ({totalItems} ITEMS)</span>
      <div className="mt-2">
        <div className="flex justify-between">
          <span>Total MRP</span>
          <div className="flex items-center">
            <span>
              <FaIndianRupeeSign />
            </span>
            <span>{actualAmount}</span>
          </div>
        </div>
        <div className="flex justify-between mt-1">
          <span>Discount on MRP</span>
          <div className="flex items-center">
            <span>-</span>
            <span>
              <FaIndianRupeeSign />
            </span>
            <span>{actualPrice}</span>
          </div>
        </div>
        <div className="flex justify-between mt-1 border-b pb-2">
          <span>Convenience Fee</span>
          <div className="flex items-center">
            <span>
              <FaIndianRupeeSign />
            </span>
            <span>{Convenience_Fee}</span>
          </div>
        </div>
        <div className="flex justify-between mt-1 ">
          <span className="font-bold">Total Amount</span>
          <div className="flex items-center">
            <span>
              <FaIndianRupeeSign />
            </span>
            <span>{totalAmount}</span>
          </div>
        </div>
        <div className="mt-4">
          <button className="bg-rose-400 w-full p-2">PLACE ORDER</button>
        </div>
      </div>
    </div>
  );
}

export default Cost;
