import React from "react";
import Item from "./Item";
import {allproducts} from "../AllProducts/allproducts"
function ItemList() {
  const products=allproducts;
  return (
    <div className="bg-gray-100 mt-22 mb-2 p-2 grid grid-cols-2 sm:grid-cols-7 gap-3 ">
      {products.map((item) => (
        <Item key={item.id} item={item} />
      ))}
    </div>
  );
}

export default ItemList;
