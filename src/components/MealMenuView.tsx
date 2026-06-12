/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Plus, 
  Download, 
  ArrowUpDown, 
  CheckCircle2, 
  UtensilsCrossed, 
  TrendingUp, 
  AlertTriangle, 
  Timer, 
  Zap, 
  X,
  PlusCircle,
  Clock
} from "lucide-react";
import { MealItem, AppScreen } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface MealMenuViewProps {
  meals: MealItem[];
  onAddMeal: (meal: MealItem) => void;
  onScreenChange: (screen: AppScreen) => void;
  searchQuery: string;
}

export default function MealMenuView({
  meals,
  onAddMeal,
  onScreenChange,
  searchQuery
}: MealMenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Items");
  const [sortBy, setSortBy] = useState<"name" | "price" | "default">("default");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states for adding a new meal
  const [newMealName, setNewMealName] = useState("");
  const [newMealPrice, setNewMealPrice] = useState("");
  const [newMealCategory, setNewMealCategory] = useState<"Main Course" | "Quick Bites" | "Healthy Bowls" | "Beverages">("Healthy Bowls");
  const [newMealDescription, setNewMealDescription] = useState("");
  const [newMealStatus, setNewMealStatus] = useState<"Available" | "Out of Stock">("Available");
  const [newMealTag, setNewMealTag] = useState<string>("");
  const [newMealQueue, setNewMealQueue] = useState("Short Queue!");
  const [newMealWait, setNewMealWait] = useState("Est. wait: < 3 mins");
  const [newMealIcon, setNewMealIcon] = useState<"bolt" | "timer" | "warning">("bolt");

  // Filter & search implementation
  const categories = ["All Items", "Main Course", "Quick Bites", "Healthy Bowls", "Beverages"];

  const filteredMealsBySearchAndCategory = meals.filter((meal) => {
    const matchesCategory = selectedCategory === "All Items" || meal.category === selectedCategory;
    const matchesSearch = 
      meal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meal.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort implementation
  const sortedMeals = [...filteredMealsBySearchAndCategory].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === "price") {
      return a.price - b.price;
    }
    return 0; // Default ordering
  });

  // Dynamically calculate KPIs
  const totalMealsCount = meals.length;
  const availableMealsCount = meals.filter((meal) => meal.status === "Available").length;
  const soldOutMealsCount = meals.filter((meal) => meal.status === "Out of Stock").length;

  // Handle Add Meal Form Submit
  const handleAddMealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMealName || !newMealPrice) return;

    // Use a high-quality preset food image based on category selection
    let categoryImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuCh3iA2ndzU8USgB0CRG3Bo_hGCO-2yy3go5KKldIn7Pkd050SCBEt13ucQkqQwIp7Qgf_0VrgE50edmqhH-RXGV1hF9ee0C1L-C6yMmqqNZsAOFnhoKCtZv4KFfhQvT6mN-4TvgTzgD_IT5YcVYWEt2NdflMQ3xUdE0WNB-LrN7g4gR-FytnbZTApX5ToDyguDyrQhuAQz7ntEKohbH9oUGslSd3pwX9aAtoe3uJttZZLuH-WGGgvzqwGJE59nn-sUg6es_74W_Wo"; // Bowly by default
    if (newMealCategory === "Main Course") {
      categoryImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuAR-WVqN_sOE5a-H0-5BaKQbU6tFQsJQRekdnX9cPaM--UHaIpMvVdikeKX4qrHtNAg1Oq3wgAtTRJ6vyvDa0mfx5D_xxTLf1UGNTRIXuz0ABZ1CUgfttWQ-ts0JysYl9ZIHq6k29uWVA5DpPJTErvsU2hwEif8I5M4TW4KpHaXG1Bb5e663fiYio5OanYJ9UxNOnR6S-C9WYTUJcF4uSydbBQCvMERzt0MLqdMx9lmBYeD_dhB27ACiHnf6mMiWVBJQIYlR3JBC04"; // Ramen
    } else if (newMealCategory === "Quick Bites") {
      categoryImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuBoK_FhUEgF8X8ndxotml21kUAmdmzMCe8hEKfu5S0yOEkJsUYOobUWzSJCLFY1M6LxqJxwSZgX1YrOXE9D8nPlmolLuV4Is4wR6erMfF3bd9ZoL6a9RabhISEQ5o4EGcTBHhVNTtuBYOmquF0tnqlPQ_PLBemfZ1QV66NpB67HQLEK0M5ylh2DtGelQtpb5OZCgQ8eUhFYLUpGNv-TPFDZKSEJDEWY1bUSgUnhlYsMYD6kEAYy1ZaYG36-xtt1oOuxoTFmDmED08I"; // Artisan Pizza
    }

    const createdMeal: MealItem = {
      id: `meal-${Date.now()}`,
      name: newMealName,
      price: parseFloat(newMealPrice),
      description: newMealDescription || `${newMealName} freshly prepared at our student kitchen hall.`,
      image: categoryImage,
      category: newMealCategory,
      status: newMealStatus,
      tag: newMealTag || null,
      queueStatus: newMealQueue,
      queueInfo: newMealWait,
      queueIcon: newMealIcon,
      nextAvailable: newMealStatus === "Out of Stock" ? "Within 2 hours" : null
    };

    onAddMeal(createdMeal);

    // Reset Form
    setNewMealName("");
    setNewMealPrice("");
    setNewMealDescription("");
    setNewMealTag("");
    setNewMealQueue("Short Queue!");
    setNewMealWait("Est. wait: < 3 mins");
    setNewMealIcon("bolt");
    setNewMealStatus("Available");
    setIsAddModalOpen(false);
  };

  // Export Menu action
  const handleExportMenu = () => {
    const listContent = `CanteenIQ Meal Menu Configurations\n` +
      `Exported at: ${new Date().toLocaleString()}\n` +
      `Total Meals Configured: ${totalMealsCount} (Available: ${availableMealsCount}, Sold Out: ${soldOutMealsCount})\n\n` +
      meals.map((m, idx) => `${idx + 1}. [${m.status}] ${m.name} (${m.category}) - $${m.price.toFixed(2)}\n   "${m.description}"\n   Queue status: ${m.queueStatus} (${m.queueInfo})`).join("\n\n");

    const blob = new Blob([listContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `CanteenIQ-MealMenu-${Date.now()}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-24 px-6 pb-6 max-w-[1440px] mx-auto w-full font-sans">
      
      {/* Hero Stats Row */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl shadow-sm border-l-4 border-primary">
          <div className="flex justify-between items-start mb-2">
            <span className="text-on-surface-variant/80 font-bold text-xs uppercase tracking-wide">Total Meals Listed</span>
            <UtensilsCrossed size={18} className="text-primary" />
          </div>
          <div className="text-3xl font-black text-primary">{totalMealsCount}</div>
          <div className="text-xs font-semibold text-on-surface-variant/70 mt-1">Across 4 food categories</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl shadow-sm border-l-4 border-emerald-500">
          <div className="flex justify-between items-start mb-2">
            <span className="text-on-surface-variant/80 font-bold text-xs uppercase tracking-wide">Currently Available</span>
            <CheckCircle2 size={18} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-on-surface">{availableMealsCount}</div>
          <div className="text-xs font-semibold text-on-surface-variant/70 mt-1">{soldOutMealsCount} Foods currently sold out</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl shadow-sm border-l-4 border-secondary-container">
          <div className="flex justify-between items-start mb-2">
            <span className="text-on-surface-variant/80 font-bold text-xs uppercase tracking-wide">Live Queue Load</span>
            <Clock size={18} className="text-secondary-container" />
          </div>
          <div className="text-3xl font-black text-on-secondary-container">Moderate</div>
          <div className="text-xs font-semibold text-on-surface-variant/70 mt-1">Avg. waiting: 4 mins response</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl shadow-sm border-l-4 border-primary-container">
          <div className="flex justify-between items-start mb-2">
            <span className="text-on-surface-variant/80 font-bold text-xs uppercase tracking-wide">Kitchen Status</span>
            <Zap size={18} className="text-primary-container" />
          </div>
          <div className="text-3xl font-black text-on-surface">Optimal</div>
          <div className="text-xs font-semibold text-on-surface-variant/70 mt-1">All prep stations active</div>
        </div>
      </section>

      {/* Filters & Custom Sorting actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  isSelected 
                    ? "bg-primary text-white shadow-md" 
                    : "bg-white text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex gap-3 self-end sm:self-auto">
          {/* Custom Sort Controller */}
          <button
            onClick={() => {
              if (sortBy === "default") setSortBy("name");
              else if (sortBy === "name") setSortBy("price");
              else setSortBy("default");
            }}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-white border border-outline-variant rounded-xl text-xs font-bold text-on-surface-variant hover:bg-surface-container-low transition-all cursor-pointer"
          >
            <ArrowUpDown size={14} />
            <span>Sort: {sortBy === "default" ? "Standard" : sortBy === "name" ? "By Name" : "By Price"}</span>
          </button>

          <button
            onClick={handleExportMenu}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-white border border-outline-variant rounded-xl text-xs font-bold text-on-surface-variant hover:bg-surface-container-low transition-all cursor-pointer"
          >
            <Download size={14} />
            <span>Export Configuration</span>
          </button>
        </div>
      </div>

      {/* Bento Grid layout of meal elements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        <AnimatePresence mode="popLayout">
          {sortedMeals.map((meal) => {
            const isAvailable = meal.status === "Available";
            
            return (
              <motion.div
                key={meal.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                className={`glass-panel rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(109,40,217,0.05)] hover:shadow-lg transition-all border border-white/40 flex flex-col justify-between ${
                  !isAvailable ? "opacity-80 grayscale-[0.1]" : ""
                }`}
              >
                {/* Header Image box */}
                <div className="h-48 relative overflow-hidden bg-surface-container flex items-center justify-center">
                  <img
                    alt={meal.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-all select-none"
                    src={meal.image}
                  />

                  {/* Badges layout */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {/* Stock pill */}
                    <span className={`status-pill inline-flex items-center gap-1 shadow-sm ${
                      isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        isAvailable ? "bg-green-500 animate-pulse" : "bg-red-500"
                      }`} />
                      {meal.status}
                    </span>

                    {/* Tag label */}
                    {meal.tag && (
                      <span className="status-pill bg-primary-container/10 text-primary inline-flex items-center gap-1 shadow-sm">
                        <TrendingUp size={12} />
                        {meal.tag}
                      </span>
                    )}
                  </div>

                  {/* Dark Sold out overlay */}
                  {!isAvailable && (
                    <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                      <span className="px-4 py-2 bg-white/95 rounded-full font-bold text-xs text-red-600 shadow-xl tracking-widest uppercase">
                        SOLD OUT
                      </span>
                    </div>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="font-bold text-on-surface tracking-tight text-base truncate flex-1 leading-tight">
                        {meal.name}
                      </h3>
                      <span className="font-extrabold text-primary shrink-0 text-base">
                        ${meal.price.toFixed(2)}
                      </span>
                    </div>
                    
                    <p className="text-xs font-semibold text-on-surface-variant/80 line-clamp-2 leading-relaxed mb-4">
                      {meal.description}
                    </p>
                  </div>

                  {/* Bottom Line Status Indicator component */}
                  <div className={`p-3 rounded-xl flex items-center gap-3 border ${
                    !isAvailable 
                      ? "bg-surface-container/65 text-on-surface-variant border-transparent" 
                      : meal.queueIcon === "warning"
                        ? "bg-red-500/10 text-red-700 border-red-200"
                        : "bg-secondary-container/10 text-primary border-secondary-container/20"
                  }`}>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold leading-none mb-1">
                        {meal.queueStatus}
                      </div>
                      <div className="text-[10px] text-on-surface-variant leading-none">
                        {meal.queueInfo}
                      </div>
                    </div>
                    
                    {/* Lucide Queue icon indicators */}
                    {meal.queueIcon === "bolt" && <Zap size={14} className="fill-primary/20 shrink-0 text-primary" />}
                    {meal.queueIcon === "timer" && <Timer size={14} className="shrink-0" />}
                    {meal.queueIcon === "warning" && <AlertTriangle size={14} className="shrink-0 text-red-500" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Dash Trigger: Add New Meal Card */}
        <div 
          onClick={() => setIsAddModalOpen(true)}
          className="glass-panel rounded-2xl border-2 border-dashed border-outline-variant flex flex-col items-center justify-center p-6 gap-3 group cursor-pointer hover:border-primary transition-all duration-300 min-h-[340px] bg-white/10"
        >
          <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center group-hover:bg-primary transition-colors duration-300 shadow-md">
            <Plus className="text-primary group-hover:text-white transition-colors" size={20} />
          </div>
          <div className="text-center select-none">
            <div className="text-sm text-on-surface font-extrabold">Add New Meal</div>
            <div className="text-xs text-on-surface-variant font-medium mt-1">Draft or publish instantly</div>
          </div>
        </div>
      </div>

      {/* Framer Animated Modal Backdrop for Add Food Item */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Modal Screen Veil */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-on-surface/50 backdrop-blur-sm"
            />

            {/* Modal Content Box */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative glass max-w-[520px] w-full p-6 rounded-2xl shadow-2xl ambient-glow bg-white z-10"
            >
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <PlusCircle className="text-primary" size={20} />
                  <h3 className="text-lg font-bold text-on-surface">Publish New Meal</h3>
                </div>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 text-on-surface-variant hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Form elements */}
              <form onSubmit={handleAddMealSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Meal Name *</label>
                    <input
                      required
                      type="text"
                      value={newMealName}
                      onChange={(e) => setNewMealName(e.target.value)}
                      placeholder="e.g., Avocado Green Bagel"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-outline-variant outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Price ($USD) *</label>
                    <input
                      required
                      step="0.01"
                      type="number"
                      value={newMealPrice}
                      onChange={(e) => setNewMealPrice(e.target.value)}
                      placeholder="e.g., 8.50"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-outline-variant outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Category</label>
                    <select
                      value={newMealCategory}
                      onChange={(e) => setNewMealCategory(e.target.value as any)}
                      className="w-full px-3 py-2 text-sm rounded-xl border border-outline-variant outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white transition-all cursor-pointer"
                    >
                      <option value="Main Course">Main Course</option>
                      <option value="Quick Bites">Quick Bites</option>
                      <option value="Healthy Bowls">Healthy Bowls</option>
                      <option value="Beverages">Beverages</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Badge Tag</label>
                    <input
                      type="text"
                      value={newMealTag}
                      onChange={(e) => setNewMealTag(e.target.value)}
                      placeholder="e.g., Popular, New, Chef Special"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-outline-variant outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={newMealDescription}
                    onChange={(e) => setNewMealDescription(e.target.value)}
                    placeholder="Short description of ingredients..."
                    className="w-full px-3 py-2 text-sm rounded-xl border border-outline-variant outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Initial Status</label>
                    <select
                      value={newMealStatus}
                      onChange={(e) => setNewMealStatus(e.target.value as any)}
                      className="w-full px-3 py-2 text-sm rounded-xl border border-outline-variant outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white transition-all cursor-pointer"
                    >
                      <option value="Available">Available</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">Canteen Queue Badge</label>
                    <select
                      value={newMealQueue}
                      onChange={(e) => {
                        setNewMealQueue(e.target.value);
                        if (e.target.value === "Short Queue!") {
                          setNewMealWait("Est. wait: < 3 mins");
                          setNewMealIcon("bolt");
                        } else if (e.target.value === "Fast Moving") {
                          setNewMealWait("Stock levels: Medium");
                          setNewMealIcon("timer");
                        } else {
                          setNewMealWait("Est. wait: 12-15 mins");
                          setNewMealIcon("warning");
                        }
                      }}
                      className="w-full px-3 py-2 text-sm rounded-xl border border-outline-variant outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white transition-all cursor-pointer"
                    >
                      <option value="Short Queue!">Short Queue!</option>
                      <option value="Fast Moving">Fast Moving</option>
                      <option value="Busy Station">Busy Station</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3 flex gap-3 justify-end border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-on-surface-variant hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-primary hover:bg-primary-container rounded-xl shadow transition-all cursor-pointer"
                  >
                    Publish Meal
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
