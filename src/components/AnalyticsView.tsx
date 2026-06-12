/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from "react";
import { 
  Smile, 
  AlertTriangle, 
  LineChart, 
  Sparkles, 
  TrendingUp, 
  HelpCircle, 
  Download, 
  Layers,
  Award
} from "lucide-react";
import { ANALYTICS_BG } from "../data";
import { motion } from "motion/react";

interface AnalyticsViewProps {
  searchQuery: string;
}

export default function AnalyticsView({ searchQuery }: AnalyticsViewProps) {
  const [timeframe, setTimeframe] = useState<"Daily" | "Weekly" | "Monthly">("Daily");
  const [hoveredCell, setHoveredCell] = useState<number | null>(null);

  // Generate 70 cells for weekly analytics heat grid with random weights representing crowded levels
  const weeklyCells = Array.from({ length: 70 }, (_, i) => {
    // Semi-stochastic weights to render patterns resembling meal peaks
    const row = Math.floor(i / 7);
    const col = i % 7;
    let base = 0.15;
    if (row >= 4 && row <= 6) base += 0.55; // Lunch hour peaks
    if (col >= 1 && col <= 4) base += 0.25; // Mid-week busy peaks
    const weight = Math.min(Math.max(base + (Math.sin(i) * 0.1), 0.05), 1.0);
    return { id: i, weight };
  });

  return (
    <div className="pt-24 px-6 pb-6 max-w-[1440px] mx-auto w-full font-sans">
      
      {/* Time-scale Switch Header row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">Canteen Analytics</h2>
          <p className="text-sm font-semibold text-on-surface-variant/75 mt-0.5">
            Intelligent crowd density analysis and predictive visit patterns.
          </p>
        </div>

        <div className="flex bg-surface-container rounded-xl p-1 shadow-sm w-fit self-end md:self-auto">
          {(["Daily", "Weekly", "Monthly"] as const).map((mode) => {
            const isSelected = timeframe === mode;
            return (
              <button
                key={mode}
                onClick={() => setTimeframe(mode)}
                className={`px-5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  isSelected 
                    ? "bg-white text-primary shadow" 
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Bento Info row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Emerald card */}
        <div className="glass-card p-5 rounded-2xl flex flex-col justify-between shadow-sm border-l-4 border-emerald-500">
          <div>
            <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Best Time to Visit
            </span>
            <h3 className="text-2xl font-black text-on-surface mt-3">14:15 - 15:00</h3>
          </div>
          <p className="text-xs font-semibold text-on-surface-variant/90 mt-4 leading-relaxed">
            Predicted occupancy: <span className="text-emerald-600 font-extrabold">12%</span>. Perfect window for quick counter turnaround.
          </p>
        </div>

        {/* Orange card */}
        <div className="glass-card p-5 rounded-2xl flex flex-col justify-between shadow-sm border-l-4 border-amber-500">
          <div>
            <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Avoid Peak Rush
            </span>
            <h3 className="text-2xl font-black text-on-surface mt-3">12:30 - 13:15</h3>
          </div>
          <p className="text-xs font-semibold text-on-surface-variant/90 mt-4 leading-relaxed">
            High volume warning: <span className="text-amber-600 font-extrabold">88%</span> average capacity. Expect longer queues.
          </p>
        </div>

        {/* Efficiency score rating card */}
        <div className="glass-card p-5 rounded-2xl flex flex-col justify-between shadow-sm border-l-4 border-primary">
          <div>
            <span className="text-[10px] font-extrabold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Efficiency Score
            </span>
            <h3 className="text-2xl font-black text-on-surface mt-3">A+ Rating</h3>
          </div>
          <p className="text-xs font-semibold text-on-surface-variant/90 mt-4 leading-relaxed">
            Campus billing & service lines are running on peak capacities at optimal levels.
          </p>
        </div>
      </div>

      {/* Middle Row: Big graph and weekly heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Large density chart column */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl shadow-xl shadow-primary/5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-base font-bold text-on-surface tracking-tight">
              Crowd Density Over Day Fast-metrics
            </h3>
            <span className="text-xs font-bold text-primary px-3 py-1 rounded bg-primary/15">
              Live Predictions
            </span>
          </div>

          {/* Graphical columns representation */}
          <div className="h-[280px] w-full flex items-end gap-3 px-2 relative min-h-[160px]">
            {/* Grid Helper lines */}
            <div className="absolute inset-x-0 bottom-0 h-[80%] border-b border-outline-variant/30 flex flex-col justify-between pointer-events-none">
              <div className="w-full border-t border-outline-variant/10" />
              <div className="w-full border-t border-outline-variant/10" />
              <div className="w-full border-t border-outline-variant/10" />
            </div>

            {/* Simulated interactive pillars */}
            {[
              { label: "08:00", val: 30 },
              { label: "09:30", val: 45 },
              { label: "11:00", val: 60 },
              { label: "12:30", val: 90 },
              { label: "14:00", val: 85 },
              { label: "15:30", val: 40 },
              { label: "17:00", val: 35 },
              { label: "18:30", val: 50 },
              { label: "20:00", val: 25 },
            ].map((bar, index) => (
              <div key={bar.label} className="flex-1 flex flex-col items-center group h-full justify-end relative">
                {/* Tooltip on active hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-on-surface text-white text-[10px] font-bold px-2 py-1 rounded absolute -translate-y-16 mb-2 pointer-events-none z-20 shadow-md">
                  Capacity: {bar.val}%
                </div>

                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${bar.val}%` }}
                  transition={{ type: "spring", stiffness: 100, damping: 14, delay: index * 0.04 }}
                  className="w-full bg-gradient-to-t from-primary/30 to-primary rounded-t-lg transition-transform duration-300 group-hover:scale-x-105"
                />
                
                <span className="text-[10px] font-bold text-on-surface-variant/75 mt-2.5">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly matrix heatmap block */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between shadow-xl shadow-primary/5">
          <h3 className="text-base font-bold text-on-surface tracking-tight mb-4">
            Weekly Predictive Heatmap
          </h3>

          <div className="flex-1 grid grid-cols-7 gap-1.5 max-h-[220px]">
            {/* 70 tiny matrix squares */}
            {weeklyCells.map((cell) => (
              <div
                key={cell.id}
                onMouseEnter={() => setHoveredCell(cell.id)}
                onMouseLeave={() => setHoveredCell(null)}
                className="rounded-sm cursor-pointer transition-all hover:scale-125 hover:z-20 shadow-inner relative"
                style={{
                  backgroundColor: `rgba(83, 0, 183, ${cell.weight})`
                }}
              >
                {hoveredCell === cell.id && (
                  <div className="absolute bg-on-surface text-white text-[9px] px-1.5 py-0.5 rounded shadow -top-6 left-1/2 -translate-x-1/2 font-bold z-30 whitespace-nowrap">
                    Cell: {Math.round(cell.weight * 100)}% load
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6">
            <span className="text-[10px] font-bold text-on-surface-variant">Quiet</span>
            <div className="flex-1 mx-3 h-2 rounded-full bg-gradient-to-r from-primary/10 via-primary/55 to-primary" />
            <span className="text-[10px] font-bold text-on-surface-variant">Full Peak</span>
          </div>
        </div>
      </div>

      {/* Bottom row asymmetrical section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Trend Insights summary */}
        <div className="md:col-span-5 glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-on-surface tracking-tight mb-4">
              Key Trend Observations
            </h3>
            
            <ul className="space-y-4">
              <li className="flex gap-3 p-2.5 rounded-xl hover:bg-white/45 transition-colors border border-transparent">
                <span className="text-primary bg-primary/10 p-2 rounded-lg shrink-0 h-max flex items-center justify-center">
                  <TrendingUp size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-on-surface">Morning Surge Trend</p>
                  <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed mt-0.5">
                    Breakfast rush occurs approx. 15 minutes earlier than average on Mondays.
                  </p>
                </div>
              </li>

              <li className="flex gap-3 p-2.5 rounded-xl hover:bg-white/45 transition-colors border border-transparent">
                <span className="text-secondary bg-secondary-container/15 p-2 rounded-lg shrink-0 h-max flex items-center justify-center">
                  <Sparkles size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-on-surface">High-Precision AI Estimation</p>
                  <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed mt-0.5">
                    Model forecasting accuracy currently benchmarking at <span className="text-primary font-bold">94.2% precision</span>.
                  </p>
                </div>
              </li>

              <li className="flex gap-3 p-2.5 rounded-xl hover:bg-white/45 transition-colors border border-transparent">
                <span className="text-red-600 bg-red-100 p-2 rounded-lg shrink-0 h-max flex items-center justify-center">
                  <AlertTriangle size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold text-on-surface">Check-point Bottleneck Alert</p>
                  <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed mt-0.5">
                    Payment terminal checkout A is registering slow clearance rates under moderate loads.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Executive 3D abstract visualization asset slot */}
        <div className="md:col-span-7 relative overflow-hidden rounded-2xl h-[260px] shadow-sm flex flex-col justify-end bg-gray-950">
          {/* Preset image from spec details */}
          <img
            alt="Advanced data landscape"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover absolute inset-0 select-none pointer-events-none opacity-90"
            src={ANALYTICS_BG}
          />
          {/* Black Vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

          <div className="relative z-10 p-6">
            <span className="text-[10px] font-extrabold text-white bg-primary px-2.5 py-0.5 rounded-full uppercase tracking-widest leading-none mb-2 inline-block">
              Engine Core Model
            </span>
            <h4 className="text-white text-lg font-black tracking-tight leading-tight">
              Advanced AI Core Calibration
            </h4>
            <p className="text-white/80 text-xs font-medium leading-relaxed mt-1">
              Simulating spatial load distributions across 14 access entry gates.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
