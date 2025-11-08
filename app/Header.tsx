"use client";
import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Header() {
     const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#ffffff] max-w-6xl w-full   mx-auto m-5 rounded-full text-[#232323] py-4 pl-8 pr-1 ">
        <div className="flex justify-between items-center">
        {/* logo & title */}
<div className="flex items-center space-x-2">
<Image 
    src="/logo.png" 
   alt="logo image" 
   width={40} 
   height={30}  
   className="hidden sm:block" />
        <h1 className="text-xl  font-bold">Socrates</h1>
</div>
        {/* navigation links */}
        <ul className=" hidden md:flex space-x-4 text-sm font-bold">
            <li className="inline-block mr-4">Tutorial</li>
            <li className="inline-block mr-4">Features</li>
            <li className="inline-block mr-4">Pricing</li>
            <li className="inline-block mr-4">FAQ</li>
            <li className="inline-block mr-4">Blog</li>
        </ul>
        {/* CTA button */}
        <div className="flex items-center space-x-4 sm:space-x-0">

            <button className="bg-[#232323] text-[#cecece] text-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full ">
                Create Account
                </button>

                {/* Mobile Menu Button */}
            <button
              className="md:hidden  text-[#8e8e8e] font-bold"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={28} />
            </button>
        </div>
        
        </div>

        {/* Sidebar Overlay (Mobile) */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/40 z-40 flex md:hidden">
            <div className="w-48 bg-[#1d1d1d] shadow-xl p-6 space-y-6 relative">
              {/* Close button */}
              <button
                className="absolute top-4 right-4 text-[#e7e6e7]"
                onClick={() => setIsOpen(false)}
              >
                <X size={28} />
              </button>

              {/* Sidebar Links */}
              <ul className="flex flex-col text-sm text-[#909090] space-y-4 mt-12 ">
                <li className="inline-block mr-4">Tutorial</li>
                <li className="inline-block mr-4">Features</li>
                <li className="inline-block mr-4">Pricing</li>
                <li className="inline-block mr-4">FAQ</li>
                <li className="inline-block mr-4">Blog</li>
              </ul>
            </div>

            {/* Click outside closes sidebar */}
            <div
              className="flex-1"
              onClick={() => setIsOpen(false)}
            ></div>
          </div>
        )}
      
    </header>
  );
}