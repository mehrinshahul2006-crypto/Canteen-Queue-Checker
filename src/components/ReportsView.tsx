/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileText, 
  Search, 
  ArrowUpDown, 
  SlidersHorizontal, 
  ShieldAlert, 
  CheckCircle2, 
  Trash2,
  Calendar,
  Layers,
  HardDriveDownload,
  CheckCircle
} from "lucide-react";
import { QueueReport, QueueStatusType } from "../types";
import { AVATARS } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface ReportsViewProps {
  reports: QueueReport[];
  onClearReports?: () => void;
  searchQuery: string;
}

export default function ReportsView({ 
  reports, 
  onClearReports,
  searchQuery 
}: ReportsViewProps) {
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Search filter implementation
  const filteredReports = reports.filter((rep) => {
    const matchesSearch = 
      rep.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.comment.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = statusFilter === "All" || rep.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const handleExportText = () => {
    const dataTxt = `CanteenIQ Operational Logs & Reports History Archive\n` +
      `Exported on: ${new Date().toLocaleString()}\n` +
      `Total Log Entries: ${filteredReports.length}\n` +
      `==========================================\n\n` +
      filteredReports.map((r, i) => `${i + 1}. [${r.status}] By: ${r.author} (${r.timeAgo})\n   "${r.comment}"\n   People indicator: ${r.peopleCount ?? "N/A"}`).join("\n\n");

    const blob = new Blob([dataTxt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `CanteenIQ-ReportsHistory-${Date.now()}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-24 px-6 pb-6 max-w-[1440px] mx-auto w-full font-sans">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">System Archives</h2>
          <p className="text-sm font-semibold text-on-surface-variant/75 mt-0.5">
            Administrative history logs and records of submitted queue indexes.
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={handleExportText}
            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl shadow-md cursor-pointer hover:bg-primary-container hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            <HardDriveDownload size={14} />
            <span>Download Archive</span>
          </button>

          {onClearReports && (
            <button
              onClick={onClearReports}
              className="flex items-center gap-1.5 px-4 py-2 bg-red-100 text-red-700 text-xs font-bold rounded-xl hover:bg-red-200 transition-all cursor-pointer"
            >
              <Trash2 size={14} />
              <span>Clear History</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Filter Switch list */}
      <div className="bg-white/45 glass rounded-2xl p-4 ambient-glow mb-6 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex gap-1.5 flex-wrap">
          {["All", "Free", "Moderate", "Crowded"].map((filter) => {
            const isSelected = statusFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`px-4 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  isSelected 
                    ? "bg-primary text-white shadow-sm" 
                    : "text-on-surface-variant hover:bg-gray-100"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="text-xs font-extrabold text-on-surface-variant/80">
          Showing {filteredReports.length} Historical Records
        </div>
      </div>

      {/* Reports Listing logs */}
      <div className="glass rounded-2xl overflow-hidden shadow-sm bg-white/45 border border-white/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-150 text-[11px] font-black text-on-surface-variant/70 uppercase tracking-widest bg-surface-container-low/40">
                <th className="py-4 px-6">Reporter</th>
                <th className="py-4 px-6">Status State</th>
                <th className="py-4 px-6">Live Report Note</th>
                <th className="py-4 px-6">Registered Count</th>
                <th className="py-4 px-6 text-right">Relative Time</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredReports.length > 0 ? (
                  filteredReports.map((rep) => (
                    <motion.tr
                      key={rep.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-b border-gray-100 hover:bg-white/60 transition-colors"
                    >
                      {/* Avatar Profile Column */}
                      <td className="py-4 px-6 font-semibold text-xs text-on-surface">
                        <div className="flex items-center gap-3">
                          <img
                            alt={rep.author}
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-full border border-primary/10 object-cover"
                            src={rep.avatar}
                          />
                          <span className="font-bold">{rep.author}</span>
                        </div>
                      </td>

                      {/* Status pill Column */}
                      <td className="py-4 px-6">
                        <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                          rep.status === "Free" 
                            ? "bg-green-100 text-green-700 font-black uppercase" 
                            : rep.status === "Moderate" 
                              ? "bg-orange-100 text-orange-700 font-black uppercase" 
                              : "bg-red-100 text-red-700 font-black uppercase"
                        }`}>
                          {rep.status}
                        </span>
                      </td>

                      {/* Comment text Column */}
                      <td className="py-4 px-6 text-xs font-semibold text-on-surface-variant leading-normal max-w-[280px] truncate">
                        {rep.comment}
                      </td>

                      {/* Counts Column */}
                      <td className="py-4 px-6 text-xs text-on-surface font-semibold">
                        {rep.peopleCount ? `${rep.peopleCount} individuals` : "Not provided"}
                      </td>

                      {/* Relative Time Column */}
                      <td className="py-4 px-6 text-xs text-on-surface-variant font-bold text-right">
                        {rep.timeAgo}
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-16 text-center">
                      <FileText className="mx-auto text-on-surface-variant/20 mb-3" size={44} />
                      <p className="text-sm font-extrabold text-on-surface-variant">
                        No archive reports matched.
                      </p>
                      <p className="text-xs font-semibold text-on-surface-variant/70 mt-1">
                        Try clearing search fields or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
