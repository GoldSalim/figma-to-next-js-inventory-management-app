"use client";

import React from "react";
import { HandCoins, MoveUp } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// --- DUMMY DATA ---
const barData = [
  { name: "A", order: 90, sales: 75 },
  { name: "B", order: 60, sales: 90 },
  { name: "C", order: 60, sales: 90 },
  { name: "D", order: 60, sales: 90 },
];

const pieData = [{ name: "Main", value: 100 }];

const summaryCards = [
  { title: "Today's sales", value: "30,000", color: "text-[#7c3aed]", percent: "12%" },
  { title: "Today's total orders", value: "270", color: "text-[#3b82f6]", percent: "12%" },
  { title: "Today's revenue", value: "1,000", color: "text-[#ef4444]", percent: "12%" },
  { title: "Today's customers", value: "100", color: "text-[#eab308]", percent: "12%" },
];

export default function DashboardV2() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] p-8 font-sans antialiased">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* --- TOP ROW: KPI CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryCards.map((card, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 shadow-md flex flex-col items-center text-center">
              <div className="flex items-center justify-between w-full mb-2">
                <HandCoins className="w-8 h-8 text-black stroke-[1.5]" />
                <div className={`text-3xl font-semibold ${card.color}`}>
                  {card.value}
                </div>
                <div className="flex items-center text-[#22c55e] text-xs font-bold">
                  <MoveUp className="w-3 h-3 mr-1" />
                  {card.percent}
                </div>
              </div>
              <p className="text-gray-600 text-sm font-medium">{card.title}</p>
            </div>
          ))}
        </div>

        {/* --- MIDDLE ROW: ANALYTICS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Main Bar Chart Card */}
          <div className="bg-white rounded-xl p-6 shadow-md lg:col-span-2 h-[420px] relative">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-sm font-bold text-gray-800">Todays data</h3>
              {/* Custom Legend */}
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-[#fde047] rounded-sm"></div>
                  <span className="text-sm font-semibold text-gray-700">Order</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-[#6366f1] rounded-sm"></div>
                  <span className="text-sm font-semibold text-gray-700">Sales</span>
                </div>
              </div>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ left: -40, bottom: 0 }}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Bar dataKey="order" fill="#fde047" radius={[0, 0, 0, 0]} barSize={55} />
                  <Bar dataKey="sales" fill="#6366f1" radius={[0, 0, 0, 0]} barSize={55} />
                </BarChart>
              </ResponsiveContainer>
              {/* Bottom Border Line to match UI */}
              <div className="w-full h-[2px] bg-black mt-[-2px]"></div>
              <div className="w-[2px] h-[250px] bg-black absolute bottom-[68px] left-[45px]"></div>
            </div>
          </div>

          {/* Pie Chart Card */}
          <div className="bg-white rounded-xl p-6 shadow-md h-[420px] flex flex-col">
            <h3 className="text-sm font-bold text-[#1e1b4b] mb-4">Top selling Products</h3>
            <div className="flex-grow flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={0}
                    outerRadius="95%"
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill="#0f172a" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}