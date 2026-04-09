"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Contact", href: "/contact" },
  { name: "Gift Card", href: "/gift-card" },
  { name: "Our story", href: "/our-story" },
  { name: "Table Booking", href: "/table-booking" },

];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 md:p-9 p-5 flex justify-between items-center pointer-events-none">
      {/* Brand Logo */}
      <div className="pointer-events-auto">
        <Link href="/">
          <img src="/images/nav-logo.svg" alt="nav-logo" className="md:w-24 w-20" />
        </Link>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-8 pointer-events-auto bg-[#F0F8FF]/90 backdrop-blur-md px-10 py-3 rounded-full text-[#0A1128] font-bold shadow-lg">
        {navLinks.map((link) => (
          <Link key={link.name} href={link.href} className="hover:text-[#0066CC] transition-colors uppercase cursor-pointer">
            {link.name}
          </Link>
        ))}
      </div>

      {/* Mobile Menu Toggle & Dropdown */}
      <div className="md:hidden flex pointer-events-auto relative">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="bg-[#F0F8FF] px-5 py-2 rounded-full shadow-lg text-[#0A1128] font-bold z-50 relative uppercase"
        >
          {isOpen ? "CLOSE" : "MENU"}
        </button>

        {isOpen && (
          <div className="absolute top-14 right-0 bg-[#F0F8FF] shadow-2xl rounded-2xl p-5 flex flex-col gap-4 text-[#0A1128] font-bold text-xl min-w-[200px]">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="hover:text-[#0066CC] transition-colors uppercase border-b border-[#0A1128]/10 pb-2 last:border-none"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
