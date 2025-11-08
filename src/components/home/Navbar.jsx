import React from "react";


export default function Navbar() {
  return (
    <nav className="flex items-center justify-between w-full px-6 py-4 text-white bg-black shadow-md">
      {/* Left: Logo */}
      <div className="flex items-center space-x-3">
        <div className="px-5 py-3 rounded-md bg-neutral-900">
         <img src="./navlogo.png" className="w-6 h-6" alt="" />
        </div>
      </div>

      {/* Middle: Nav Links */}
      <ul className="hidden space-x-8 text-sm font-semibold md:flex">
        <li className="transition cursor-pointer hover:text-yellow-400">Home</li>
        <li className="transition cursor-pointer hover:text-yellow-400">About Us</li>
        <li className="transition cursor-pointer hover:text-yellow-400">Shop</li>
        <li className="transition cursor-pointer hover:text-yellow-400">Blog</li>
        <li className="transition cursor-pointer hover:text-yellow-400">Contact Us</li>
        <li className="font-bold text-yellow-500 cursor-pointer">Create Free QR</li>
      </ul>

      {/* Right: Buttons */}
      <div className="flex items-center space-x-4">
        <button className="px-4 py-2 font-semibold text-yellow-400 transition border border-yellow-500 rounded-md hover:bg-yellow-500 hover:text-black">
          Try Demo Card
        </button>
        <button className="px-5 py-2 font-semibold text-black transition bg-yellow-500 rounded-md hover:bg-yellow-400">
          Login
        </button>
      </div>
    </nav>
  );
}
