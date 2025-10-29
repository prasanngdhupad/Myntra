import React from "react";
import { FaStar } from "react-icons/fa";
import { addItem } from "../features/MyntraSlice";
import { useDispatch } from "react-redux";

function Item({ item }) {
  const dispatch=useDispatch()
  return (
    <div className="bg-white p-2 max-h-[500px]">
      <div className="flex justify-center">
        <img src={item.image} alt="" className="h-[350px] sm:h-[300px] w-full object-fit" />
      </div>
      <div className="flex items-center gap-1 font-medium">
        <span>{item.rating}</span>
        <span className="text-orange-300">
          <FaStar />
        </span>
        <span>| {item.review}</span>
      </div>
      <div className="font-medium">
        <span>{item.name}</span>
      </div>
      <div className=" line-clamp-2 max-h-[50px]">
        <span className="text-gray-400 ">{item.des}</span>
      </div>
      <div className="flex gap-2">
        <span className="font-medium">Rs {item.price}</span>
        <span className="text-gray-400 line-through">
          Rs {item.actualPrice}
        </span>
        <span className="text-yellow-400">({item.discount}% off)</span>
      </div>
      <div className="w-full font-medium mt-1">
        <button className="bg-rose-500 text-white w-full p-3 rounded-xl cursor-pointer hover:bg-rose-400 active:text-rose-500 active:bg-white transition-colors duration-100"
        onClick={()=>dispatch(addItem(item))}>Add to Bag</button>
      </div>
    </div>
  );
}

export default Item;
