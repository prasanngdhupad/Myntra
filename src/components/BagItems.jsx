import React from "react";
import { IoClose } from "react-icons/io5";
import { useDispatch} from "react-redux";
import { deleteItem,incrementQuantity,decrementQuantity } from "../features/MyntraSlice";

function BagItems({ item }) {
  const dispatch = useDispatch();
  return (
    <div className="relative w-[800px] gap-2 flex justify-around border border-gray-400 bg-white p-2 rounded-lg mb-3">
      <button
        onClick={() => dispatch(deleteItem(item.id))}
        className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
      >
        <IoClose size={20} />
      </button>

      <div className="flex justify-center h-[220px]">
        <img
          src={item.image}
          alt={item.name}
          className=" sm:h-[200px] object-cover"
        />
      </div>

      <div className="w-[600px] space-y-1">
        <div className="font-medium">
          <span>{item.name}</span>
        </div>
        <div className="overflow-hidden">
          <span className="text-gray-400">{item.des}</span>
        </div>
        <div className="flex gap-2">
          <span className="font-medium">Rs {item.price}</span>
          <span className="text-gray-400 line-through">
            Rs {item.actualPrice}
          </span>
          <span className="text-yellow-400">({item.discount}% off)</span>
        </div>
        <div className="space-y-1 text-sm text-gray-600">
          <p>14 Days return available</p>
          <p>
            Delivered by <span className="font-medium">10 OCT 2025</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-2 rounded-sm border" onClick={()=>dispatch(decrementQuantity(item))}>-</button>
          <span>{item.quantity}</span>
          <button className="px-2 rounded-sm border" onClick={()=>dispatch(incrementQuantity(item))}>+</button>
        </div>
      </div>
    </div>
  );
}

export default BagItems;
