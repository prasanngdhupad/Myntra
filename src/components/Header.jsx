import React, { useState } from "react";
import { CgProfile } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoBagCheckOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const [hamClick, sethanClick] = useState(false);
  const count = useSelector((state) => state.myntra.addedItems);
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="w-full pl-1 sm:pl-10 pt-5 flex items-center gap-4">
        {/* logo */}
        <Link to="/" className="">
          <img
            src="images/myntra-logo.png"
            alt=""
            className="h-[50px] w-[40px] sm:h-[70px] sm:w-[50px] "
          />
        </Link>

        {/* header components */}

        <div className=" hidden pl-15 list-none space-x-2 font-medium text-gray-800 gap-5 mr-15 sm:flex">
          <li>
            <Link to="/">MEN</Link>
          </li>
          <li>
            <Link to="/">WOMEN</Link>
          </li>
          <li>
            <Link to="/">KIDS</Link>
          </li>
          <li>
            <Link to="/">HOME</Link>
          </li>
          <li>
            <Link to="/">BEAUTY</Link>
          </li>
          <li>
            <Link to="/">GENZ</Link>
          </li>
          <li>
            <Link to="/">STUDIO</Link>
          </li>
        </div>

        {/* Search */}

        <div className="min-w-[450px]  border border-gray-500 flex p-1 rounded-sm text-gray-500 sm:min-w-[600px] sm:text-[18px] ">
          <button className="cursor-pointer ">
            <CiSearch className="text-xl sm:text-2xl sm:w-10 " />
          </button>
          <input
            type="text"
            className=" w-full focus:outline-none pl-2 "
            placeholder="Search for Products,Brands and more"
          />
        </div>

        {/* personal info */}

        <div className="hidden justify-end ml-[100px] gap-8 sm:flex">
          <Link to="/">
            <div className="flex flex-col items-center">
              <CgProfile className="text-2xl text-gray-600" />
              <span>Profile</span>
            </div>
          </Link>
          <Link to="/">
            <div className="flex flex-col items-center">
              <CiHeart className="text-2xl text-gray-600 " />
              <span>Wishlist</span>
            </div>
          </Link>
          <Link to="/bag">
            <div className="flex flex-col items-center relative">
              <IoBagCheckOutline className="text-2xl text-gray-600" />
              <span>Bag</span>
              <div className="absolute top-[-8px] right-[-7px] px-[5px] rounded-[50%] bg-red-500 flex justify-center text-white">
                {count}
              </div>
            </div>
          </Link>
        </div>

        {/* hamburger */}

        <div className="sm:hidden ml-4">
          <div
            className="bg-gray-200 p-1 rounded-sm mr-2"
            onClick={() => sethanClick(!hamClick)}
          >
            <GiHamburgerMenu className="text-3xl sm:hidden" />
          </div>
        </div>
      </div>

      {hamClick && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 1 }}
        >
          <div
            className={`list-none font-medium text-white mt-2  sm:hidden mx-2`}
          >
            <div className="flex w-full justify-center items-center text-xl mt-1 p-2 bg-rose-500 rounded-sm ">
              <CgProfile />
              <span className="ml-1">Profile</span>
            </div>
            <div className="flex w-full justify-center text-xl items-center mt-1 p-2 bg-rose-500 rounded-sm">
              <CiHeart />
              <span className="ml-1">Wishlist</span>
            </div>
            <div className="flex w-full justify-center text-xl items-center mt-1 p-2 bg-rose-500 rounded-sm">
              <IoBagCheckOutline />
              <span className="ml-1">Bag</span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default Header;
