/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, Bell, HelpCircle } from "lucide-react";
import { AVATARS } from "../data";

interface HeaderProps {
  onSearchChange?: (val: string) => void;
  searchValue?: string;
}

export default function Header({ onSearchChange, searchValue = "" }: HeaderProps) {
  const [activeTab, setActiveTab] = useState<"Live View" | "Schedule" | "Feedback">("Live View");

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-280px)] h-16 bg-white/45 dark:bg-gray-900/40 backdrop-blur-xl border-b border-white/20 dark:border-white/10 shadow-sm flex items-center justify-between px-6 z-40">
      {/* Search Input Container */}
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full group">
          <Search 
            size={18} 
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" 
          />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search queues, meals, or students..."
            className="w-full bg-white/50 border-none outline-none focus:outline-none rounded-full pl-11 pr-4 py-2 text-sm text-on-surface focus:ring-2 focus:ring-primary/20 transition-all font-sans bg-surface-container-low/50"
          />
        </div>
      </div>

      {/* Top Navigation Row */}
      <nav className="flex items-center gap-8 ml-6">
        {(["Live View", "Schedule", "Feedback"] as const).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-semibold tracking-wide cursor-pointer transition-all duration-200 pb-1 relative ${
                isActive 
                  ? "text-primary border-b-2 border-primary" 
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </nav>

      {/* Profile and Notification Badges */}
      <div className="flex items-center gap-4 ml-6">
        <button className="p-2 text-on-surface-variant hover:bg-secondary-container/15 hover:text-primary rounded-full transition-colors cursor-pointer relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full animate-pulse" />
        </button>

        <button className="p-2 text-on-surface-variant hover:bg-secondary-container/15 hover:text-primary rounded-full transition-colors cursor-pointer">
          <HelpCircle size={18} />
        </button>

        <div className="h-8 w-8 rounded-full overflow-hidden border-2 border-primary/25 cursor-pointer hover:border-primary transition-all shadow-sm">
          <img 
            alt="User Avatar" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover" 
            src={AVATARS.manager} 
          />
        </div>
      </div>
    </header>
  );
}
