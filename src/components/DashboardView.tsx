/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Users, 
  UserPlus, 
  Timer, 
  TrendingUp, 
  TrendingDown, 
  Heart, 
  Activity, 
  ShieldAlert, 
  Download,
  Flame,
  MessageSquareQuote
} from "lucide-react";
import { MealItem, CommunityPost, AppScreen } from "../types";
import { DENSITY_MAIN_HALL, DENSITY_CAFE_WING } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface DashboardViewProps {
  meals: MealItem[];
  communityPosts: CommunityPost[];
  liveCrowdLevel: number;
  studentsWaiting: number;
  estWaitTime: number;
  lastManualOverride: string;
  onScreenChange: (screen: AppScreen) => void;
  searchQuery: string;
}

export default function DashboardView({
  meals,
  communityPosts,
  liveCrowdLevel,
  studentsWaiting,
  estWaitTime,
  lastManualOverride,
  onScreenChange,
  searchQuery
}: DashboardViewProps) {
  const [activeSegment, setActiveSegment] = useState<"Main Hall" | "Cafe Wing">("Main Hall");
  const [exporting, setExporting] = useState(false);

  // Density datasets based on selection
  const densityData = activeSegment === "Main Hall" ? DENSITY_MAIN_HALL : DENSITY_CAFE_WING;

  // Filter community posts based on search query
  const filteredPosts = communityPosts.filter(
    (post) =>
      post.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.statusTag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Export Log action trigger
  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      
      // Build text file and trigger browser download
      const logContent = `CanteenIQ System Log - Exported at ${new Date().toLocaleString()}\n\n` +
        `--- Operational Status ---\n` +
        `Live Crowd Level: ${liveCrowdLevel}%\n` +
        `Students Waiting: ${studentsWaiting}\n` +
        `Est. Wait Time: ${estWaitTime} mins\n` +
        `Last Manual Override: ${lastManualOverride}\n\n` +
        `--- Live Menu Statistics ---\n` +
        `Total Active Meals Listed: ${meals.length}\n` +
        `Available Meals: ${meals.filter(m => m.status === "Available").length}\n` +
        `Out of Stock: ${meals.filter(m => m.status === "Out of Stock").length}\n\n` +
        `--- Community Stream Feed ---\n` +
        communityPosts.map((p) => `[${p.timeAgo}] ${p.author} reported ${p.status}: "${p.comment}"`).join("\n") +
        `\n\n--- END OF SYSTEM LOG ---`;

      const blob = new Blob([logContent], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `CanteenIQ-SystemLog-${Date.now()}.txt`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1200);
  };

  return (
    <div className="pt-24 px-6 pb-6 max-w-[1440px] mx-auto w-full font-sans">
      {/* Welcome Title */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">
          Canteen Overview
        </h2>
        <p className="text-sm font-semibold text-on-surface-variant/75 mt-1">
          Real-time occupancy metrics and community analytics of the Main Student Hub.
        </p>
      </div>

      {/* Bento Grid Top Level Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* KPI: Crowd Level */}
        <div 
          onClick={() => onScreenChange(AppScreen.Analytics)}
          className="glass-card hover:scale-[1.01] transition-all p-6 rounded-2xl relative overflow-hidden group cursor-pointer border-t-4 border-orange-500 shadow-sm"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-2.5 rounded-xl bg-orange-400/10 text-orange-600">
              <Flame size={20} className="fill-orange-500/10" />
            </div>
            <span className="text-xs font-bold text-orange-600 px-3 py-1 bg-orange-500/10 rounded-full uppercase tracking-wider">
              {liveCrowdLevel > 75 ? "Heavy" : liveCrowdLevel > 40 ? "Moderate" : "Light"}
            </span>
          </div>
          <h3 className="text-xs font-extrabold text-on-surface-variant/70 uppercase tracking-widest">
            Live Crowd Level
          </h3>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl font-extrabold text-on-surface select-none tracking-tight">
              {liveCrowdLevel}%
            </span>
            <span className="text-xs font-bold text-red-600 flex items-center bg-red-500/10 px-1.5 py-0.5 rounded gap-0.5">
              <TrendingUp size={12} />
              12%
            </span>
          </div>
        </div>

        {/* KPI: Students Waiting */}
        <div 
          onClick={() => onScreenChange(AppScreen.LiveQueue)}
          className="glass-card hover:scale-[1.01] transition-all p-6 rounded-2xl relative overflow-hidden group cursor-pointer border-t-4 border-primary shadow-sm"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
              <Users size={20} className="fill-primary/10" />
            </div>
            <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-wider">
              Active Queuing
            </span>
          </div>
          <h3 className="text-xs font-extrabold text-on-surface-variant/70 uppercase tracking-widest">
            Students Waiting
          </h3>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl font-extrabold text-on-surface select-none tracking-tight">
              {studentsWaiting}
            </span>
            <span className="text-xs font-medium text-on-surface-variant/80">
              Active in queue line
            </span>
          </div>
        </div>

        {/* KPI: Estimated Wait Time */}
        <div 
          onClick={() => onScreenChange(AppScreen.LiveQueue)}
          className="glass-card hover:scale-[1.01] transition-all p-6 rounded-2xl relative overflow-hidden group cursor-pointer border-t-4 border-secondary-container shadow-sm"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-2.5 rounded-xl bg-secondary-container/10 text-on-secondary-container">
              <Timer size={20} />
            </div>
            <span className="text-xs font-bold text-emerald-600 px-3 py-1 bg-emerald-500/10 rounded-full uppercase tracking-wider">
              Optimal Feed
            </span>
          </div>
          <h3 className="text-xs font-extrabold text-on-surface-variant/70 uppercase tracking-widest">
            Est. Wait Time
          </h3>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-4xl font-extrabold text-on-surface select-none tracking-tight">
              {estWaitTime}
              <span className="text-lg font-medium ml-1">mins</span>
            </span>
            <span className="text-xs font-bold text-emerald-600 flex items-center bg-emerald-500/10 px-1.5 py-0.5 rounded gap-0.5 ml-2">
              <TrendingDown size={12} />
              2m
            </span>
          </div>
        </div>
      </div>

      {/* Middle Row: Graph and Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Graph Area Column */}
        <div className="lg:col-span-8 glass-card p-6 rounded-2xl flex flex-col justify-between shadow-xl shadow-primary/5 min-h-[420px]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-on-surface tracking-tight">
                Live Queue Density
              </h3>
              <p className="text-xs font-medium text-on-surface-variant/80">
                Real-time heat status metrics of servicing counters
              </p>
            </div>
            <div className="flex gap-2">
              {(["Main Hall", "Cafe Wing"] as const).map((seg) => {
                const isSelected = activeSegment === seg;
                return (
                  <button
                    key={seg}
                    onClick={() => setActiveSegment(seg)}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                      isSelected 
                        ? "bg-primary text-white shadow-sm" 
                        : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-primary"
                    }`}
                  >
                    {seg}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Heat Map Graphic Bar Rendering */}
          <div className="flex-1 rounded-xl bg-gradient-to-br from-primary/5 to-secondary-container/10 border border-white/40 dark:border-white/5 relative flex items-end justify-center overflow-hidden p-6 min-h-[220px]">
            {/* Animated Glow Elements */}
            <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-primary/20 blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-secondary-container/25 blur-3xl animate-pulse [animation-delay:1.5s]" />

            {/* Custom Interactive Bars */}
            <div className="z-10 w-full flex items-end justify-between gap-3 h-full pt-10 px-4">
              {densityData.map((data, index) => {
                const heightPercentage = data.density;
                let barColor = "bg-primary/50 hover:bg-primary/60";
                if (heightPercentage >= 85) {
                  barColor = "bg-primary hover:bg-primary/90 shadow-xl shadow-primary/30";
                } else if (heightPercentage >= 65) {
                  barColor = "bg-primary/85 hover:bg-primary/95 shadow-md shadow-primary/15";
                } else if (heightPercentage >= 40) {
                  barColor = "bg-primary/70 hover:bg-primary/80";
                }

                return (
                  <div key={data.hour} className="flex-1 flex flex-col items-center group h-full justify-end">
                    {/* Tooltip on Hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-on-surface text-white text-[11px] px-2 py-1 rounded absolute -translate-y-16 mb-2 text-center pointer-events-none z-20 shadow">
                      {data.hour}: {heightPercentage}% density
                    </div>
                    {/* Animated Bar with Framer Motion */}
                    <motion.div
                      layout
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercentage}%` }}
                      transition={{ type: "spring", stiffness: 100, damping: 15, delay: index * 0.05 }}
                      className={`w-full rounded-t-lg transition-all duration-300 ${barColor}`}
                    />
                    <span className="text-[10px] font-bold text-on-surface-variant/80 mt-2 select-none">
                      {data.hour}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Central Badge Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0">
              <Activity className="text-primary/10 animate-subtle-glow" size={72} />
              <p className="text-[11px] font-extrabold text-primary/30 uppercase tracking-widest mt-2 select-none">
                Processing Service Speed...
              </p>
            </div>
          </div>
        </div>

        {/* Community Feed / Reports Stream */}
        <div className="lg:col-span-4 glass-card p-6 rounded-2xl flex flex-col justify-between shadow-xl shadow-primary/5">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-on-surface tracking-tight">
                Live Community Feed
              </h3>
              <span className="p-1 px-2.5 bg-secondary-container/25 text-primary rounded text-[10px] font-bold">
                Live Stream
              </span>
            </div>

            {/* Community Feed List */}
            <div className="space-y-4 max-h-[310px] overflow-y-auto pr-1 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => (
                    <motion.div
                      key={post.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 120, damping: 16 }}
                      className="p-4 rounded-xl bg-white/45 dark:bg-gray-850/45 border border-white/20 hover:border-primary/20 hover:shadow-sm transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <img
                          alt="User avatar"
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full border border-primary/10 object-cover"
                          src={post.avatar}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-on-surface truncate">
                            {post.author}
                          </p>
                          <p className="text-[10px] text-on-surface-variant font-semibold">
                            {post.timeAgo}
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-xs font-medium text-on-surface-variant/90 leading-relaxed italic pr-2 select-none">
                        &ldquo;{post.comment}&rdquo;
                      </p>

                      <div className="mt-3 flex gap-1">
                        <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          post.status === "Free" 
                            ? "bg-green-55 text-green-700 bg-green-100" 
                            : post.status === "Moderate" 
                              ? "bg-amber-55 text-amber-700 bg-amber-100" 
                              : "bg-red-55 text-red-700 bg-red-100"
                        }`}>
                          {post.statusTag}
                        </span>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <MessageSquareQuote className="mx-auto text-on-surface-variant/20 mb-2" size={36} />
                    <p className="text-xs font-semibold text-on-surface-variant/60">
                      No matching community posts.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Footer System Status Panel */}
      <div className="glass-card p-4 rounded-2xl flex items-center justify-between border border-primary/10">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>
            <p className="text-xs font-bold text-on-surface uppercase tracking-tight">
              SYSTEM ONLINE
            </p>
          </div>
          <p className="text-xs font-medium text-on-surface-variant">
            Last updated/manual override at: <span className="text-primary font-bold">{lastManualOverride}</span>
          </p>
        </div>

        <div>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center gap-1.5 text-primary text-xs font-bold px-4 py-2 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer"
          >
            {exporting ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <Download size={14} />
                <span>Export Log</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
