import React, { useState } from 'react'
import { RxCaretDown } from "react-icons/rx";
import { IoIosSearch } from "react-icons/io";
import { RiDiscountPercentLine } from "react-icons/ri";
import { MdOutlineAssignmentInd } from "react-icons/md";
import { FaCartArrowDown } from "react-icons/fa";
import { SiSwiggy } from "react-icons/si";

function Header() {
  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => setToggle(true);
  const hideSideMenu = () => setToggle(false);

  const links = [

    {
      icon: <SiSwiggy />,
      name: "Swiggy corporate",
    },

    {
      icon: <IoIosSearch />,
      name: "Search",
    },
   
    {
      icon: <RiDiscountPercentLine />,
      name: "Offer",
      sup: "New"
    },

     {
      icon: <RiDiscountPercentLine />,
      name: "help",
    },

    {
      icon: <MdOutlineAssignmentInd />,
      name: "Sign in",
    },

    {
      icon: <FaCartArrowDown />,
      name: "Cart",
      sup: 0
    },

  ];

  return (
    <>
      {/* Black Overlay */}
      <div
        onClick={hideSideMenu}
        className="fixed top-0 left-0 w-full h-full bg-black duration-500 z-20"
        style={{
          opacity: toggle ? 0.5 : 0,
          visibility: toggle ? "visible" : "hidden",
        }}
      ></div>

      {/* LEFT SIDE MENU */}
      <div
        className="fixed top-0 left-0 w-[280px] h-full bg-white shadow-xl duration-500 p-5 z-30"
        style={{
          transform: toggle ? "translateX(0)" : "translateX(-100%)",
        }}
      >
        <h2 className="text-xl font-bold mb-4">Menu</h2>

        <p className="cursor-pointer text-red-600" onClick={hideSideMenu}>
          Close
        </p>

        <ul className="mt-5 space-y-3 font-medium">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">Profile</li>
          <li className="cursor-pointer">Orders</li>
          <li className="cursor-pointer">Help</li>
        </ul>
      </div>

      {/* HEADER */}
      <div className="p-[15px] shadow-xl bg-white relative z-10">
        <div className="max-w-[1200px] mx-auto flex items-center">
          
          {/* Logo */}
          <div className="w-[100px]">
            <img src="images/swiggy.png" className="w-full" alt="logo" />
          </div>

          {/* Location + Toggle Button */}
          <div className="ml-4 text-[18px]">
            <span className="font-bold border-b-[3px] border-black">Bihar</span>
            Utarpradesh India
            <RxCaretDown
              fontSize={25}
              className="inline text-amber-800 cursor-pointer ml-1"
              onClick={showSideMenu}
            />
          </div>

          {/* NAV LINKS */}
          <nav className="flex list-none ml-auto font-bold text-[18px] gap-10">
            {links.map((item, index) => (
              <li key={index} className="flex cursor-pointer hover:text-amber-700 items-center gap-2 cursor-pointer">
                {item.icon}
                {item.name}
                 <sup className='text-amber-900'>{item.sup}</sup>
               
              </li>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}

export default Header;