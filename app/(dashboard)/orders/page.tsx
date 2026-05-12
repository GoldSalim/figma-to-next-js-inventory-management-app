"use client";

import React from "react";
import { Search, Calendar, ChevronDown, Plus } from "lucide-react";

// --- DUMMY DATA ---
const ordersData = [
  {
    id: "#7676",
    date: "06/30/2022",
    customer: "Ramesh Chaudhary",
    salesChannel: "Store name",
    destination: "Lalitpur",
    items: 3,
    status: "Completed",
  },
  {
    id: "#7676",
    date: "06/30/2022",
    customer: "Ramesh Chaudhary",
    salesChannel: "Store name",
    destination: "Lalitpur",
    items: 3,
    status: "Pending",
  },
  {
    id: "#7676",
    date: "06/30/2022",
    customer: "Ramesh Chaudhary",
    salesChannel: "Store name",
    destination: "Lalitpur",
    items: 3,
    status: "Completed",
  },
  {
    id: "#7676",
    date: "06/30/2022",
    customer: "Ramesh Chaudhary",
    salesChannel: "Store name",
    destination: "Lalitpur",
    items: 3,
    status: "Completed",
  },
  {
    id: "#7676",
    date: "06/30/2022",
    customer: "Ramesh Chaudhary",
    salesChannel: "Store name",
    destination: "Lalitpur",
    items: 3,
    status: "Completed",
  },
];

export default function OrdersTable() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-[1200px] mx-auto bg-white rounded-md shadow-sm border border-gray-100 p-8">
        
        {/* --- HEADER SECTION --- */}
        <div className="flex justify-between items-center pb-6 border-b border-gray-100">
          <h1 className="text-2xl font-semibold text-[#111827]">Orders</h1>
          <div className="flex space-x-4">
            <button className="px-4 py-2 border border-[#8b5cf6] text-[#8b5cf6] font-medium rounded hover:bg-purple-50 transition-colors">
              Export to excel
            </button>
            <button className="px-4 py-2 border border-[#8b5cf6] text-[#8b5cf6] font-medium rounded hover:bg-purple-50 transition-colors">
              Import Orders
            </button>
            <button className="px-4 py-2 bg-[#6d28d9] text-white font-medium rounded flex items-center hover:bg-[#5b21b6] transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              New Orders
            </button>
          </div>
        </div>

        {/* --- FILTER & SEARCH SECTION --- */}
        <div className="flex justify-between items-center py-6 border-b border-gray-100">
          <div className="relative w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search order ID"
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded text-sm placeholder-gray-300 focus:outline-none focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6]"
            />
          </div>

          <div className="flex space-x-3">
            <button className="p-2 border border-gray-200 rounded text-gray-600 hover:bg-gray-50">
              <Calendar className="w-5 h-5" />
            </button>
            
            <div className="relative">
              <select className="appearance-none bg-white border border-gray-200 text-gray-700 py-2 pl-4 pr-10 rounded leading-tight focus:outline-none focus:border-gray-400">
                <option>Sales</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-600">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>

            <div className="relative">
              <select className="appearance-none bg-white border border-gray-200 text-gray-700 py-2 pl-4 pr-10 rounded leading-tight focus:outline-none focus:border-gray-400">
                <option>Status</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-600">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>

            <div className="relative">
              <select className="appearance-none bg-white border border-gray-200 text-gray-700 py-2 pl-4 pr-10 rounded leading-tight focus:outline-none focus:border-gray-400">
                <option>Filter</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-600">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        {/* --- TABLE SECTION --- */}
        <div className="overflow-x-auto mt-4">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-300 text-[15px] text-gray-800">
                <th className="py-4 px-4 font-medium w-12">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#8b5cf6] focus:ring-[#8b5cf6]" />
                </th>
                <th className="py-4 px-4 font-medium">order ID</th>
                <th className="py-4 px-4 font-medium">Date</th>
                <th className="py-4 px-4 font-medium">Customer</th>
                <th className="py-4 px-4 font-medium">Sales channel</th>
                <th className="py-4 px-4 font-medium">Destination</th>
                <th className="py-4 px-4 font-medium text-center">Items</th>
                <th className="py-4 px-4 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody className="text-[14px] text-gray-700">
              {ordersData.map((order, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#8b5cf6] focus:ring-[#8b5cf6]" />
                  </td>
                  <td className="py-4 px-4">{order.id}</td>
                  <td className="py-4 px-4">{order.date}</td>
                  <td className="py-4 px-4">{order.customer}</td>
                  <td className="py-4 px-4">{order.salesChannel}</td>
                  <td className="py-4 px-4">{order.destination}</td>
                  <td className="py-4 px-4 text-center">{order.items}</td>
                  <td className="py-4 px-4 flex justify-center">
                    <span
                      className={`px-6 py-1.5 rounded-full text-sm font-medium ${
                        order.status === "Completed"
                          ? "bg-[#52c488] text-[#0f5132]" // Teal-ish green for completed
                          : "bg-[#bdec74] text-[#4d6a1b]" // Yellow-ish green for pending
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
      </div>
    </div>
  );
}