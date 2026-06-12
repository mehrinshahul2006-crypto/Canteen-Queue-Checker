/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  LayoutDashboard, 
  Users, 
  Utensils, 
  BarChart3, 
  ScrollText, 
  Settings, 
  LogOut, 
  Zap 
} from "lucide-react";
import { AppScreen } from "../types";
import { motion } from "motion/react";

interface SidebarProps {
  activeScreen: AppScreen;
  onScreenChange: (screen: AppScreen) => void;
  onQuickUpdateClick: () => void;
}

export default function Sidebar({ 
  activeScreen, 
  onScreenChange, 
  onQuickUpdateClick 
}: SidebarProps) {
  const menuItems = [
    { id: AppScreen.Dashboard, label: "Dashboard", icon: LayoutDashboard },
    { id: AppScreen.LiveQueue, label: "Live Queue", icon: Users },
    { id: AppScreen.MealMenu, label: "Meal Menu", icon: Utensils },
    { id: AppScreen.Analytics, label: "Analytics", icon: BarChart3 },
    { id: AppScreen.Reports, label: "Reports", icon: ScrollText },
  ];

  return (
    <aside className="w-[280px] h-screen fixed left-0 top-0 bg-white/45 dark:bg-gray-900/40 backdrop-blur-xl border-r border-white/20 dark:border-white/10 shadow-[0_10px_30px_rgba(109,40,217,0.08)] flex flex-col justify-between py-6 z-50">
      <div>
        {/* Brand Identity Header */}
        <div className="px-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center shadow-md shadow-primary/20">
              <span className="text-white font-bold text-lg select-none">Q</span>
            </div>
            <div>
              <h1 className="font-sans text-xl font-extrabold text-primary select-none tracking-tight">
                CanteenIQ
              </h1>
              <p className="text-xs font-semibold text-on-surface-variant/70 tracking-widest uppercase">
                Admin Terminal
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <nav className="space-y-1.5 px-3">
          {menuItems.map((item) => {
            const isActive = activeScreen === item.id;
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group cursor-pointer text-left relative overflow-hidden ${
                  isActive 
                    ? "text-primary font-bold bg-secondary-container/20 shadow-sm border-l-4 border-primary" 
                    : "text-on-surface-variant hover:text-primary hover:bg-secondary-container/10 border-l-4 border-transparent"
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="active-sidebar-indicator"
                    className="absolute inset-0 bg-primary/5 -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <IconComponent 
                  size={20} 
                  className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-primary" : "text-on-surface-variant"}`} 
                />
                <span className="font-sans text-sm tracking-wide">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Controls & Quick Update trigger */}
      <div className="px-4 space-y-4">
        <button
          onClick={onQuickUpdateClick}
          className="w-full bg-primary text-white py-3 rounded-xl font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Zap size={16} fill="currentColor" />
          <span className="text-sm">Quick Update</span>
        </button>

        <div className="pt-4 border-t border-white/20 dark:border-white/10 space-y-1">
          <button className="w-full flex items-center gap-4 px-4 py-2.5 rounded-xl text-on-surface-variant hover:text-primary hover:bg-secondary-container/10 transition-colors cursor-pointer text-left">
            <Settings size={18} />
            <span className="text-sm">Settings</span>
          </button>
          
          <button className="w-full flex items-center gap-4 px-4 py-2.5 rounded-xl text-on-surface-variant hover:text-red-500 hover:bg-red-500/5 transition-colors cursor-pointer text-left">
            <LogOut size={18} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
