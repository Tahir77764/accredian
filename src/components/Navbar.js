"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll";

export default function Navbar({ onEnquireClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { name: "Home", to: "hero" },
    { name: "Stats", to: "stats" },
    { name: "Clients", to: "partnerships" },
    { name: "Accredian Edge", to: "edge" },
    { name: "CAT", to: "framework" },
    { name: "How It Works", to: "strategy" },
    { name: "FAQs", to: "faq" },
    { name: "Testimonials", to: "testimonials" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <div className="flex items-center">
            <Image
              src="/logo.webp"
              alt="Accredian"
              width={150}
              height={40}
              priority
              className="object-contain"
            />
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  offset={-80}
                  activeClass="text-blue-600 border-b-2 border-blue-600 pb-1"
                  className="text-[14px] font-medium transition text-black hover:text-blue-600 cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <button 
              onClick={onEnquireClick}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-[14px] font-bold hover:bg-blue-700 transition shadow-sm"
            >
              Enquire Now
            </button>
          </div>

          {/* MOBILE ICON */}
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/10 z-40"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Right Side Menu */}
          <div className="fixed top-20 right-4 w-[260px] bg-[#f5f5f5] rounded-2xl shadow-xl z-50 p-6 space-y-5">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-80}
                onClick={() => setIsMenuOpen(false)}
                className="block text-[16px] font-medium text-black hover:text-blue-600 cursor-pointer"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </>
      )}
    </nav>
  );
}