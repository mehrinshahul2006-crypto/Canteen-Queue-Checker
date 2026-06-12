/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AppScreen {
  Dashboard = "dashboard",
  LiveQueue = "live_queue",
  MealMenu = "meal_menu",
  Analytics = "analytics",
  Reports = "reports"
}

export type QueueStatusType = "Free" | "Moderate" | "Crowded";

export interface MealItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: "Main Course" | "Quick Bites" | "Healthy Bowls" | "Beverages";
  status: "Available" | "Out of Stock";
  tag: string | null;
  queueStatus: string;
  queueInfo: string;
  queueIcon: "bolt" | "timer" | "warning";
  nextAvailable?: string | null;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  comment: string;
  timeAgo: string;
  status: QueueStatusType;
  statusTag: string;
}

export interface QueueReport {
  id: string;
  author: string;
  avatar: string;
  comment: string;
  timeAgo: string;
  status: QueueStatusType;
  peopleCount?: number;
}

export interface QueueDensityData {
  hour: string;
  density: number;
}
