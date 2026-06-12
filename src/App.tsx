/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AppScreen, MealItem, CommunityPost, QueueReport, QueueStatusType } from "./types";
import { 
  INITIAL_MEALS, 
  INITIAL_COMMUNITY_FEED, 
  INITIAL_REPORTS,
  AVATARS
} from "./data";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardView from "./components/DashboardView";
import MealMenuView from "./components/MealMenuView";
import LiveQueueView from "./components/LiveQueueView";
import AnalyticsView from "./components/AnalyticsView";
import ReportsView from "./components/ReportsView";
import { motion, AnimatePresence } from "motion/react";
import { Sliders, X, CheckCircle } from "lucide-react";

export default function App() {
  const [activeScreen, setActiveScreen] = useState<AppScreen>(AppScreen.Dashboard);
  const [searchQuery, setSearchQuery] = useState("");

  // Global shared state
  const [meals, setMeals] = useState<MealItem[]>(INITIAL_MEALS);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_FEED);
  const [reports, setReports] = useState<QueueReport[]>(INITIAL_REPORTS);
  
  // Real-time KPI states
  const [liveCrowdLevel, setLiveCrowdLevel] = useState(64);
  const [studentsWaiting, setStudentsWaiting] = useState(15);
  const [estWaitTime, setEstWaitTime] = useState(8);
  const [lastManualOverride, setLastManualOverride] = useState("12:45 PM");

  // Admin Quick Calibration tool modal
  const [isQuickUpdateOpen, setIsQuickUpdateOpen] = useState(false);
  const [calibCrowd, setCalibCrowd] = useState(64);
  const [calibWaiting, setCalibWaiting] = useState(15);
  const [calibWaitTime, setCalibWaitTime] = useState(8);
  const [showOverrideToast, setShowOverrideToast] = useState(false);

  // Callback to add a new meal to menu lists
  const handleAddMeal = (newMeal: MealItem) => {
    setMeals((prev) => [newMeal, ...prev]);
  };

  // Callback when a student/admin files a live queue update report
  const handleSubmitReport = (status: QueueStatusType, count: number, comment: string) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // 1. Create a community feed post
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: "Admin Override",
      avatar: AVATARS.manager,
      comment: comment,
      timeAgo: "1 min ago",
      status: status,
      statusTag: status === "Free" ? "Fast Moving" : status === "Moderate" ? "Moderate" : "Avoid Now"
    };

    // 2. Create a historical report item
    const newReport: QueueReport = {
      id: `rep-${Date.now()}`,
      author: "Canteen Operator",
      avatar: AVATARS.manager,
      comment: comment,
      timeAgo: "Now",
      status: status,
      peopleCount: count
    };

    setCommunityPosts((prev) => [newPost, ...prev]);
    setReports((prev) => [newReport, ...prev]);

    // 3. Intelligently update the live telemetry indicators based on the submitted report!
    let newCrowdLevel = liveCrowdLevel;
    let newWaitTime = estWaitTime;

    if (status === "Free") {
      newCrowdLevel = Math.max(10, Math.min(30, count * 3));
      newWaitTime = Math.max(1, Math.min(4, Math.ceil(count / 3)));
    } else if (status === "Moderate") {
      newCrowdLevel = Math.max(40, Math.min(70, count * 4));
      newWaitTime = Math.max(5, Math.min(10, Math.ceil(count / 2)));
    } else if (status === "Crowded") {
      newCrowdLevel = Math.max(75, Math.min(98, count * 5));
      newWaitTime = Math.max(12, Math.min(30, Math.ceil(count / 1.5)));
    }

    setLiveCrowdLevel(newCrowdLevel);
    setStudentsWaiting(count);
    setEstWaitTime(newWaitTime);
    setLastManualOverride(nowTime);
  };

  // Absolute terminal telemetry calibration
  const handleQuickUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLiveCrowdLevel(calibCrowd);
    setStudentsWaiting(calibWaiting);
    setEstWaitTime(calibWaitTime);
    
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLastManualOverride(now);
    
    setIsQuickUpdateOpen(false);
    setShowOverrideToast(true);
    setTimeout(() => {
      setShowOverrideToast(false);
    }, 3000);
  };

  const handleClearReportsHistory = () => {
    setReports([]);
  };

  // Active view components router switcher
  const renderScreen = () => {
    switch (activeScreen) {
      case AppScreen.Dashboard:
        return (
          <DashboardView
            meals={meals}
            communityPosts={communityPosts}
            liveCrowdLevel={liveCrowdLevel}
            studentsWaiting={studentsWaiting}
            estWaitTime={estWaitTime}
            lastManualOverride={lastManualOverride}
            onScreenChange={(scr) => setActiveScreen(scr)}
            searchQuery={searchQuery}
          />
        );
      case AppScreen.MealMenu:
        return (
          <MealMenuView
            meals={meals}
            onAddMeal={handleAddMeal}
            onScreenChange={(scr) => setActiveScreen(scr)}
            searchQuery={searchQuery}
          />
        );
      case AppScreen.LiveQueue:
        return (
          <LiveQueueView
            reports={reports}
            onSubmitReport={handleSubmitReport}
            onScreenChange={(scr) => setActiveScreen(scr)}
            searchQuery={searchQuery}
          />
        );
      case AppScreen.Analytics:
        return <AnalyticsView searchQuery={searchQuery} />;
      case AppScreen.Reports:
        return (
          <ReportsView 
            reports={reports} 
            searchQuery={searchQuery}
            onClearReports={handleClearReportsHistory} 
          />
        );
      default:
        return <div className="p-12 text-center text-sm font-semibold">Unknown Screen State</div>;
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface custom-scrollbar text-sans relative overflow-x-hidden">
      {/* Visual Ambient Blur orbs */}
      <div className="ambient-bg-orb top-[-200px] right-[-100px] bg-primary/10" />
      <div className="ambient-bg-orb bottom-[-100px] left-[150px] bg-secondary-container/15 animate-subtle-glow" />

      {/* Main shell containing Sidebar */}
      <Sidebar 
        activeScreen={activeScreen} 
        onScreenChange={(scr) => {
          setActiveScreen(scr);
          setSearchQuery(""); // clean search parameters when switching vistas
        }}
        onQuickUpdateClick={() => {
          // Sync calibration controller states with current live metrics
          setCalibCrowd(liveCrowdLevel);
          setCalibWaiting(studentsWaiting);
          setCalibWaitTime(estWaitTime);
          setIsQuickUpdateOpen(true);
        }}
      />

      {/* Standard top header bar container */}
      <Header 
        searchValue={searchQuery}
        onSearchChange={(val) => setSearchQuery(val)}
      />

      {/* Main contents render page space */}
      <main className="ml-[280px] min-h-screen transition-all duration-300">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="w-full h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quick Calibration Controller Modal Dialog */}
      <AnimatePresence>
        {isQuickUpdateOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Modal glass backdrop vail */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuickUpdateOpen(false)}
              className="absolute inset-0 bg-on-surface/50 backdrop-blur-sm"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative glass max-w-[460px] w-full p-6 pb-5 rounded-2xl shadow-2xl ambient-glow bg-white z-10"
            >
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2 text-primary">
                  <Sliders size={20} />
                  <h3 className="text-base font-bold text-on-surface">CanteenIQ Terminal Calibration</h3>
                </div>
                <button 
                  onClick={() => setIsQuickUpdateOpen(false)}
                  className="p-1.5 text-on-surface-variant hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleQuickUpdateSubmit} className="space-y-5">
                {/* 1. Crowd slider */}
                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-on-surface-variant uppercase mb-1">
                    <span>Live Crowd Level</span>
                    <span className="text-primary font-black text-sm">{calibCrowd}%</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={calibCrowd}
                    onChange={(e) => setCalibCrowd(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                  />
                </div>

                {/* 2. Students count */}
                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-on-surface-variant uppercase mb-1">
                    <span>Students Waiting Count</span>
                    <span className="text-primary font-black text-sm">{calibWaiting} active</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={calibWaiting}
                    onChange={(e) => setCalibWaiting(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                  />
                </div>

                {/* 3. Wait time slider */}
                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-on-surface-variant uppercase mb-1">
                    <span>Estimated Wait Time</span>
                    <span className="text-primary font-black text-sm">{calibWaitTime} minutes</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="45"
                    value={calibWaitTime}
                    onChange={(e) => setCalibWaitTime(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                  />
                </div>

                <div className="bg-surface-container-low p-3 rounded-xl border border-primary/5 text-[11px] font-semibold text-on-surface-variant leading-relaxed">
                  ⚠️ Applying overrides instantly recalibrates telemetry dashboards, active displays, and student alert portals across campus.
                </div>

                {/* Overrides control triggers */}
                <div className="pt-3 border-t border-gray-100 flex gap-3 justify-end text-xs">
                  <button
                    type="button"
                    onClick={() => setIsQuickUpdateOpen(false)}
                    className="px-4 py-2 font-bold text-on-surface-variant hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 font-bold text-white bg-primary hover:bg-primary-container rounded-xl shadow transition-all cursor-pointer"
                  >
                    Calibrate System
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Calibration System Overridden Toast notification */}
      <AnimatePresence>
        {showOverrideToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 bg-on-surface text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 z-50 pointer-events-none"
          >
            <CheckCircle size={16} className="text-green-400 fill-white/10" />
            <span>Telemetry calibrated and published successfully.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
