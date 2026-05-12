"use client";
import Sidebar from "@/components/Sidebar";
import React from "react";
import { HandCoins } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// --- DUMMY DATA ---
const barData = [
  { name: "1", yellow: 85, blue: 70 },
  { name: "2", yellow: 55, blue: 85 },
  { name: "3", yellow: 55, blue: 85 },
  { name: "4", yellow: 55, blue: 85 },
];

const pieData = [{ name: "Product A", value: 100 }];

const stockAlerts = Array(3).fill({
  id: "order ID",
  date: "Date",
  quantity: "Quantity",
  alertAmt: "Alert amt.",
  status: "Status",
});

const topProducts = Array(3).fill({
  id: "order ID",
  quantity: "Quantity",
  alertAmt: "Alert amt.",
});

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#eaecf0] p-6 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* --- TOP ROW: SUMMARY CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {["Revenue", "Sales Return", "Purchase", "Income"].map((title, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col justify-center"
            >
              <h3 className="text-sm font-medium text-gray-600 mb-3">{title}</h3>
              <div className="flex items-center text-3xl font-normal">
                <HandCoins className="w-7 h-7 mr-3 text-gray-700 stroke-[1.5]" />
                <span className="text-green-500 mr-2 text-2xl">+</span>
                <span>30,000</span>
              </div>
            </div>
          ))}
        </div>

        {/* --- MIDDLE ROW: CHARTS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bar Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 lg:col-span-2 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 0, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={false} />
                <XAxis dataKey="name" axisLine={true} tick={false} />
                <YAxis axisLine={true} tick={false} />
                <Bar dataKey="yellow" fill="#fde047" radius={[2, 2, 0, 0]} />
                <Bar dataKey="blue" fill="#60a5fa" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-80 flex flex-col">
            <h3 className="text-sm font-semibold text-[#1a1c4b] mb-4">Top selling Products</h3>
            <div className="flex-grow flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius="90%"
                    fill="#11133c"
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell key="cell-0" fill="#11133c" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* --- BOTTOM ROW: TABLES --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stock Alert Table */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4 border-b pb-3 border-gray-200">Stock Alert</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-900 font-semibold">
                    <th className="pb-4 pt-2 px-2">order ID</th>
                    <th className="pb-4 pt-2 px-2">Date</th>
                    <th className="pb-4 pt-2 px-2">Quantity</th>
                    <th className="pb-4 pt-2 px-2">Alert amt.</th>
                    <th className="pb-4 pt-2 px-2">Status</th>
                  </tr>
                </thead>
                <tbody className="text-gray-500">
                  {stockAlerts.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-2">{row.id}</td>
                      <td className="py-3 px-2">{row.date}</td>
                      <td className="py-3 px-2">{row.quantity}</td>
                      <td className="py-3 px-2">{row.alertAmt}</td>
                      <td className="py-3 px-2">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Selling Products Table */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-4 border-b pb-3 border-gray-200">
              Top selling Products
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-900 font-semibold">
                    <th className="pb-4 pt-2 px-2">order ID</th>
                    <th className="pb-4 pt-2 px-2">Quantity</th>
                    <th className="pb-4 pt-2 px-2">Alert amt.</th>
                  </tr>
                </thead>
                <tbody className="text-gray-500">
                  {topProducts.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-2">{row.id}</td>
                      <td className="py-3 px-2">{row.quantity}</td>
                      <td className="py-3 px-2">{row.alertAmt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}