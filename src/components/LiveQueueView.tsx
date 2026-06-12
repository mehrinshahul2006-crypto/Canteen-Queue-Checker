/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Smile, 
  Meh, 
  Frown, 
  Users, 
  Send, 
  Heart, 
  TrendingUp, 
  Activity, 
  CheckCircle2, 
  Sparkles,
  MessageSquare
} from "lucide-react";
import { QueueReport, QueueStatusType, AppScreen } from "../types";
import { AVATARS } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface LiveQueueViewProps {
  reports: QueueReport[];
  onSubmitReport: (status: QueueStatusType, peopleCount: number, comment: string) => void;
  onScreenChange: (screen: AppScreen) => void;
  searchQuery: string;
}

export default function LiveQueueView({
  reports,
  onSubmitReport,
  onScreenChange,
  searchQuery
}: LiveQueueViewProps) {
  const [selectedStatus, setSelectedStatus] = useState<QueueStatusType>("Moderate");
  const [peopleCount, setPeopleCount] = useState<string>("15");
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Form submission handling
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network completion
    setTimeout(() => {
      const generatedComment = commentText || `Line is looking ${selectedStatus.toLowerCase()} right now at the main counters.`;
      
      onSubmitReport(
        selectedStatus, 
        parseInt(peopleCount) || 5, 
        generatedComment
      );

      setIsSubmitting(false);
      setShowSuccessModal(true);
      setCommentText("");
    }, 800);
  };

  // Filter recent reports by search query
  const filteredReports = reports.filter(
    (rep) =>
      rep.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-24 px-6 pb-6 max-w-[800px] mx-auto w-full font-sans">
      
      {/* Upper Status Update Panel */}
      <section className="glass rounded-2xl p-6 ambient-glow bg-white/45 mb-8">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-on-surface mb-1">How busy is it right now?</h3>
          <p className="text-xs font-semibold text-on-surface-variant/75">
            Your real-time crowdsourcing feedback helps 2,400+ campus students schedule their lunch.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Smiley Tactile Button selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Free Option */}
            <button
              type="button"
              onClick={() => setSelectedStatus("Free")}
              className={`group flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 relative cursor-pointer ${
                selectedStatus === "Free"
                  ? "border-green-500 bg-green-500/10 shadow-lg scale-[0.99]"
                  : "border-transparent bg-white/60 hover:border-green-400 hover:shadow-md"
              }`}
            >
              <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Smile size={32} className="text-green-600 fill-green-50" />
              </div>
              <span className="font-extrabold text-sm text-green-700">Free</span>
              <span className="text-[9px] text-green-600/70 uppercase tracking-widest font-black mt-1">
                0-5 min wait
              </span>
            </button>

            {/* Moderate Option */}
            <button
              type="button"
              onClick={() => setSelectedStatus("Moderate")}
              className={`group flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 relative cursor-pointer ${
                selectedStatus === "Moderate"
                  ? "border-orange-500 bg-orange-500/10 shadow-lg scale-[0.99]"
                  : "border-transparent bg-white/60 hover:border-orange-400 hover:shadow-md"
              }`}
            >
              <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Meh size={32} className="text-orange-600 fill-orange-50" />
              </div>
              <span className="font-extrabold text-sm text-orange-700">Moderate</span>
              <span className="text-[9px] text-orange-600/70 uppercase tracking-widest font-black mt-1">
                5-15 min wait
              </span>
            </button>

            {/* Crowded Option */}
            <button
              type="button"
              onClick={() => setSelectedStatus("Crowded")}
              className={`group flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 relative cursor-pointer ${
                selectedStatus === "Crowded"
                  ? "border-red-500 bg-red-500/10 shadow-lg scale-[0.99]"
                  : "border-transparent bg-white/60 hover:border-red-400 hover:shadow-md"
              }`}
            >
              <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Frown size={32} className="text-red-500 fill-red-50" />
              </div>
              <span className="font-extrabold text-sm text-red-600">Crowded</span>
              <span className="text-[9px] text-red-500/70 uppercase tracking-widest font-black mt-1">
                15+ min wait
              </span>
            </button>
          </div>

          {/* Input Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant/80 uppercase ml-1 mb-1">
                Estimated People in Line
              </label>
              <div className="relative">
                <Users size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  required
                  type="number"
                  placeholder="e.g., 12"
                  value={peopleCount}
                  onChange={(e) => setPeopleCount(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-outline-variant bg-white/50 focus:ring-primary/20 focus:border-primary transition-all text-sm font-semibold text-on-surface"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-on-surface-variant/80 uppercase ml-1 mb-1">
                Crowd Note / Live Comment
              </label>
              <input
                type="text"
                placeholder="e.g., Line moving fast though, Perfect time!"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-white/50 focus:ring-primary/20 focus:border-primary transition-all text-sm font-semibold text-on-surface"
              />
            </div>
          </div>

          {/* Submit Action */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-container hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Update...</span>
                </>
              ) : (
                <>
                  <span>Submit Status Update</span>
                  <Send size={14} className="ml-1" />
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Gamification, Stats & Trends panels */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Your Impact metrics gamified */}
        <div className="glass rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between h-[180px] bg-white/45">
          <div className="relative z-10">
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Your Impact</h4>
            <p className="text-xl font-black text-on-surface">Community Hero</p>
            <p className="text-xs font-semibold text-on-surface-variant/85 mt-2 max-w-[90%]">
              Your last reports saved fellow students a total of <strong className="text-primary font-bold">45 minutes</strong> in collective queue time!
            </p>
          </div>

          <div className="relative z-10 mt-4">
            <div className="flex items-end justify-between text-xs font-semibold text-on-surface-variant mb-1">
              <span>Weekly Goal progress</span>
              <span className="text-primary font-bold">8/10 Reports</span>
            </div>
            <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: "80%" }} />
            </div>
          </div>

          {/* Faded Background graphic decoration icon */}
          <div className="absolute -bottom-6 -right-6 opacity-[0.05] pointer-events-none select-none">
            <Heart size={140} className="fill-primary text-primary" />
          </div>
        </div>

        {/* Mini predictive queue analytics chart */}
        <div className="glass rounded-2xl p-5 flex flex-col justify-between bg-white/45 min-h-[180px]">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Queue Trend</h4>
            <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider animate-pulse">
              Improving
            </span>
          </div>

          {/* Mini chart visualizer bar column outputs */}
          <div className="flex items-end gap-2 px-1 h-14">
            <div className="flex-1 bg-primary/20 rounded-t-lg h-[40%] hover:bg-primary transition-all duration-300" title="12:00 PM" />
            <div className="flex-1 bg-primary/40 rounded-t-lg h-[70%] hover:bg-primary transition-all duration-300" title="12:15 PM" />
            <div className="flex-1 bg-primary rounded-t-lg h-[90%] hover:bg-primary transition-all duration-300" title="12:30 PM" />
            <div className="flex-1 bg-primary/60 rounded-t-lg h-[60%] hover:bg-primary transition-all duration-300 shadow-sm" title="12:45 PM" />
            {/* Predictive dashes column bar */}
            <div className="flex-1 bg-primary/30 rounded-t-lg h-[35%] hover:bg-primary transition-all duration-300 border-2 border-dashed border-primary" title="Predicting Next" />
          </div>

          <div className="flex justify-between text-[10px] font-bold text-on-surface-variant/75 mt-2">
            <span>12:00</span>
            <span>Now</span>
            <span>1:00 PM</span>
          </div>
        </div>
      </section>

      {/* community stream list reports */}
      <div className="glass rounded-2xl p-6 bg-white/45 border border-white/20">
        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
          <div className="p-1.5 bg-secondary-container/15 rounded-lg text-primary">
            <Sparkles size={16} />
          </div>
          <h4 className="text-base font-bold text-on-surface">Recent Student Reports</h4>
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => (
                <motion.div
                  key={report.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  className="flex items-start gap-4 p-4 hover:bg-white/45 rounded-xl transition-all border border-transparent hover:border-white/40"
                >
                  <img
                    alt={report.author}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full border border-primary/10 object-cover"
                    src={report.avatar}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-xs font-bold text-on-surface">
                        {report.author}
                      </span>
                      <span className="text-[10px] text-on-surface-variant font-semibold">
                        {report.timeAgo}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-on-surface-variant/95 leading-relaxed mt-1">
                      Reported line state as <span className={`font-bold uppercase ${
                        report.status === "Free" 
                          ? "text-green-600" 
                          : report.status === "Moderate" 
                            ? "text-orange-500" 
                            : "text-red-500"
                      }`}>{report.status}</span>. {report.comment}
                    </p>
                    {report.peopleCount && (
                      <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded-full w-max">
                        <Users size={12} />
                        <span>Approx. {report.peopleCount} individuals waiting</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-10">
                <MessageSquare className="mx-auto text-on-surface-variant/20 mb-2" size={32} />
                <p className="text-xs font-semibold text-on-surface-variant/60">
                  No queue reports matching search query.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Success Modal Dialóg trigger */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[105] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccessModal(false)}
              className="absolute inset-0 bg-on-surface/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              className="relative glass max-w-[380px] w-full p-6 rounded-2xl text-center space-y-4 bg-white z-10 shadow-2xl"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                <CheckCircle2 size={36} className="text-green-600 fill-green-50" />
              </div>
              
              <h3 className="text-lg font-bold text-on-surface">Thanks for reporting!</h3>
              
              <p className="text-xs font-semibold text-on-surface-variant/90 leading-relaxed">
                You've contributed <strong>+5 reputation points</strong> to your community dashboard. Live queues and kitchen displays have been updated instantly.
              </p>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 bg-primary hover:bg-primary-container text-white rounded-xl font-bold text-sm tracking-wide shadow-md active:scale-[0.98] transition-all cursor-pointer"
              >
                Got it!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
