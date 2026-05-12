"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Box, 
  Package, 
  ShoppingCart, 
  ReceiptText, 
  Users, 
  Menu,
  X 
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "In Stock", href: "/in-stock-tab", icon: Box },
  { name: "Products", href: "/stock", icon: Package },
  { name: "Sales", href: "/sales", icon: ShoppingCart },
  { name: "Orders", href: "/orders", icon: ReceiptText },
  { name: "Users", href: "/users", icon: Users },
];

export default function SidebarDefault() {
  const pathname = usePathname() || "";
  const [isOpen, setIsOpen] = useState(true); // Default to open or closed as you prefer

  const getSidebarStyle = () => {
    if (pathname.includes("/stock") || pathname.includes("/in-stock")) {
      return "bg-gradient-to-b from-[#0b1b3d] to-[#60a5fa]";
    }
    if (pathname.includes("/orders")) {
      return "bg-[#9333ea]";
    }
    return "bg-[#0b0e27]";
  };

  return (
    <>
      {/* FLOATING TOGGLE BUTTON (Visible when sidebar is closed) */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed top-6 left-6 z-[60] p-3 bg-[#0b0e27] text-white rounded-full shadow-lg hover:scale-110 transition-transform"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* THE SIDEBAR */}
      <aside 
        className={`fixed left-0 top-0 h-screen transition-all duration-300 ease-in-out z-50 shadow-2xl flex flex-col items-center overflow-x-hidden ${getSidebarStyle()} ${
          isOpen ? "w-24 py-6" : "w-0 py-0"
        }`}
      >
        {/* Close Button / Menu Icon */}
        <div className={`mb-10 flex-shrink-0 transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`}>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-white p-2 hover:bg-white/10 rounded-lg"
          >
            {/* Using X icon when open to signal "Close" */}
            <X className="w-8 h-8 stroke-[1.5]" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className={`flex flex-col space-y-6 w-full pb-10 transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`}>
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex flex-col items-center justify-center w-full transition-transform active:scale-95"
              >
                <div className={`p-2 rounded-xl flex flex-col items-center justify-center space-y-2 w-20 transition-all ${
                  isActive ? 'bg-white/20 shadow-inner' : 'hover:bg-white/10'
                }`}>
                  <Icon className="w-7 h-7 text-white stroke-[1.5]" />
                  <span className="text-[11px] font-medium tracking-wide text-white text-center">
                    {item.name}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}