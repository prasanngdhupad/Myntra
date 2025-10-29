import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
function Footer() {
  return (
    <div className="bg-gray-100 grid  text-gray-500 place-content-center gap-15 p-3 sm:flex">
        <div>
            <div className="font-bold text-black mb-10">
                ONLINE SHOPPING
            </div>
            <ul>
                <li>
                    <a href="">Men</a>
                </li>
                <li>
                    <a href="">Women</a>
                </li>
                <li>
                    <a href="">Kids</a>
                </li>

                <li>
                    <a href="">Home</a>
                </li>
                <li>
                    <a href="">Beauty</a>
                </li>
                <li>
                    <a href="">Genz</a>
                </li>
                <li>
                    <a href="">Gift Cards</a>
                </li>
                <li>
                    <a href="">Myntra Insider</a>
                </li>
            </ul>
        </div>

        <div>
            <div className="font-bold text-black mb-10">
                CUSTOMER POLICIES
            </div>
            <ul>
                <li>
                    <a href="">Contact Us</a>
                </li>
                <li>
                    <a href="">FAQ</a>
                </li>
                <li>
                    <a href="">T&C</a>
                </li>

                <li>
                    <a href="">Terms Of Use</a>
                </li>
                <li>
                    <a href="">Track Orders</a>
                </li>
                <li>
                    <a href="">Shipping</a>
                </li>
                <li>
                    <a href="">Cancellation</a>
                </li>
                <li>
                    <a href="">Returns</a>
                </li>
            </ul>
        </div>

        <div>
            <div className="font-bold text-black mb-10">
                EXPERIENCE MYNTRA APP ON MOBILE
            </div>
            <div className="flex items-center">
                <div>
                    <a href="">
                        <img src="images/google.png" alt="" 
                        className="h-[60px] w-[130px]"/>
                    </a>
                </div>
                <div>
                    <a href="">
                        <img src="images/appstore.png" alt="" 
                        className="h-[50px] w-[130px]"/>
                    </a>
                </div>
            </div>

            <div>
                <div className="text-black font-bold">
                    KEEP IN TOUCH
                </div>
                <div className="flex gap-2 mt-1 text-xl">
                    <a href="">
                        <FaFacebookSquare />
                    </a>
                    <a href="">
                        <FaTwitter />
                    </a>
                    <a href="">
                        <FaYoutube />
                    </a>
                    <a href="">
                        <FaInstagram />
                    </a>
                </div>
            </div>
        </div>
        <div>
            <img src="images/ss.png" alt="" className="h-[150px]"/>
        </div>
    </div>
  );
}

export default Footer;
