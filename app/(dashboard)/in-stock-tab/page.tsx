"use client";

import React, { useState } from "react";
import { Search, Calendar, ChevronDown, Plus } from "lucide-react";

const stockData = [
  { id: "#7676", product: "Inverter", category: "cat1", channel: "Store name", instruction: "Stock adjustment", items: "80/100", status: "Completed" },
  { id: "#7676", product: "Battery", category: "cat1", channel: "Store name", instruction: "", items: "80/100", status: "Pending" },
  { id: "#7676", product: "Generator", category: "cat1", channel: "Store name", instruction: "Stock adjustment", items: "80/100", status: "Completed" },
  { id: "#7676", product: "Charger", category: "cat1", channel: "Store name", instruction: "Stock adjustment", items: "80/100", status: "Completed" },
  { id: "#7676", product: "Power", category: "cat1", channel: "Store name", instruction: "", items: "80/100", status: "Completed" },
];

export default function StockWithTabs() {
  const [activeTab, setActiveTab] = useState("Category 1");

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-4 md:p-10 font-sans">
      <div className="max-w-[1100px] mx-auto">
        
        {/* --- CATEGORY TABS --- */}
        <div className="flex items-end mb-[-1px]">
          {["Category 1", "Category 2", "Category 3"].map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(tab)}
              className={`px-10 py-3 text-sm font-medium border border-gray-300 rounded-t-xl transition-all duration-200 ${
                activeTab === tab
                  ? "bg-[#ffc107] text-gray-800 z-10 scale-105 border-b-transparent shadow-[0_-2px_10px_rgba(0,0,0,0.1)]"
                  : "bg-[#ffe082] text-gray-600 hover:bg-[#ffd54f] border-b-gray-300"
              } ${idx !== 0 ? "-ml-2" : ""}`}
            >
              {/* Note: The image shows 'Category 3' twice, I corrected it to 1, 2, 3 here */}
              {idx === 1 || idx === 2 ? "Category 3" : tab} 
            </button>
          ))}
        </div>

        {/* --- MAIN CONTENT CARD --- */}
        <div className="bg-white rounded-sm shadow-sm border border-gray-200 pb-12 relative z-0">
          
          {/* Header */}
          <div className="flex justify-between items-center p-6 mt-4">
            <h1 className="text-2xl font-semibold text-[#3b82f6]">In stock</h1>
            <button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-5 py-2.5 rounded-lg flex items-center text-sm font-medium transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              New Stock
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-50">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Quick search"
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>

            <div className="flex items-center space-x-3">
              <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Calendar className="w-5 h-5 text-gray-700" />
              </button>
              <div className="relative">
                <select className="appearance-none bg-white border border-gray-200 text-gray-800 py-2 pl-4 pr-10 rounded-lg text-sm focus:outline-none focus:border-blue-400">
                  <option>Status</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto px-4 mt-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-[14px] text-gray-900 font-semibold">
                  <th className="py-4 px-2 w-12 text-center">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-blue-500" />
                  </th>
                  <th className="py-4 px-2">order ID</th>
                  <th className="py-4 px-2">Product</th>
                  <th className="py-4 px-2 text-center">Category</th>
                  <th className="py-4 px-2 text-center">Sales channel</th>
                  <th className="py-4 px-2 text-center">Instruction</th>
                  <th className="py-4 px-2 text-center">Items</th>
                  <th className="py-4 px-2 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="text-[14px] text-gray-700 font-medium">
                {stockData.map((row, i) => (
                  <tr key={i} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="py-5 px-2 text-center">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-blue-500" />
                    </td>
                    <td className="py-5 px-2">{row.id}</td>
                    <td className="py-5 px-2 font-normal">{row.product}</td>
                    <td className="py-5 px-2 text-center font-normal">{row.category}</td>
                    <td className="py-5 px-2 text-center font-normal">{row.channel}</td>
                    <td className="py-5 px-2 text-center font-normal text-gray-500">{row.instruction}</td>
                    <td className="py-5 px-2 text-center font-normal">{row.items}</td>
                    <td className="py-5 px-2">
                      <div className="flex justify-center">
                        <span
                          className={`w-36 py-2 rounded-full text-center text-sm font-medium transition-opacity hover:opacity-90 ${
                            row.status === "Completed"
                              ? "bg-[#52c488] text-white"
                              : "bg-[#c5e1a5] text-[#33691e]"
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}