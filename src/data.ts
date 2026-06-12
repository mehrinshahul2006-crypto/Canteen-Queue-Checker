/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealItem, CommunityPost, QueueReport, QueueDensityData } from "./types";

export const AVATARS = {
  alex: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEiyQwGLU24OdbkgCBErxpyY2B8IL-s9UyIJCC_r95MY3i8RX79uy7isz_8zHArEaBCUvHwY9T_oEAEpIyXOHRasZLai672ODAdQhCrgbqUfeuyM_d1YODhW5tt-njNZZC5MZTynaix73nIuLP4CoN2hNdSyLBr3OZ3UJHf8usDDBVMs6LfEac9edeQCt9cITKLDvyVKvgxI2p9w4sxSb6xxE_4cNJC55xMsXUh51aaCrmz4zUMDaJmNvMROxX3hqtho7r8tIWvmQ",
  sarahJ: "https://lh3.googleusercontent.com/aida-public/AB6AXuATJDpRZRSF3SiPDTKZNRjNiuLwCg8INRFV4bDuIKkdfgARGC0OnuKOig95gc8TqmhsZf9Scg0PUYV6Xk-5-y2yeB6-I4GJH12iM704wf7APOumROce48SAzI8P72RSygX8PRjXsfk557MA5wRtpD4zp6me9jWNnfQ16Jyek7gofxGBu_wb5jeau6vBuzmiheP71TqBnffy7fmKAcs6jP5FL1zZhS2Kr769RYXk5pupwmqQnRNqsBroYzwphIPT1Q5yhBuO7vrvoGE",
  mark: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQQ_fJlpi0q1oCEcS6FesWsnGD8YZEEd-Y-jXW4cyvMSsYRBSefAH-BA9ENLlqyiZARbJSeWtPZ8IgnrlXAYjbjLes1p-6wQgLo5AlXg6sAopUP4zwqu18BumRWK-A4u5a87_nszFCxU79A0c93BfYn0nIW2UCPG1_-PvAIBTJCHDHHQgD3ZRGPgyrL5GEwcViyGHMYmMpKiqxVdUpYPsQxgXgFqehVA4mjgZSH_KRAUAchkRFXQ-kr-n7LCMyuhvNlqqvNSa8GpQ",
  admin: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp5bt6lAJjb-COxlXvce6jZTqlkvzN2oyV10B2J_ore0Irm98_WO0xn3tDpM6oL1oIfmOewew1GPGtu5Ry6BN6rrl6okHk-RhrhOGB16u6wnmfyAiV6Z7_Hb7L6NyepIxpciNASUrGJ4NPPUrPXD6mNM_nHl1tszfVOT75DVCGEa0eghIlpbBcAhz1vhFVrEuzjmCycu6LcGEsBQvVq3afL1y0aSdR15f2q23qJdTqQIhl4S6dVPdCWxafU_TQKBe29zTpKPk0UWQ",
  sarahK: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_IS-TMZsseAN3T7m3lHS1OBc4d80mO5Fr4R3iHq-OTFYHbGjVGWP4LlOLt2GQQUNH_t30LzwY0OVdaUjjCl1zBpTq16J45kxuUIw_x6m1U5VwvF25jv7qgDzXidtWe1q1oHw3G8VlLJbTfVvD3lFTpGRuVVtl5-5z3DONa5K2qYt6spe1B5cMxnuYooBVW8rWr1KlOgh4GUYK-Zua7txuF9Cg9NqRvDDbllAQ6dnAPHnqPnVlG41QYXfG-DObOCEuZPfjSiOWvT8",
  james: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtCM4daf17_jomKl0MzEJBgbiBhLL6oJtG3TjIOZKTBqGMwMo6xjdWd2eg9rBLikVO5_qO6dBr6r5Q4IQylQglS73t8ahJYV-T-D5RZ-BT4Ni-Ja6Xtn9KNcAPaHA2XqnXlCeYUmARjOYVugZA6SyPyeEpdNliHUqrlql3GovSslSNXaeCb4zjW5PUaInOg47L9pIbY96V31i5yEcUDfGbO_0tIMaSHSGA95mS-IyhKAq3LhLRmM8xCrAGvdWuRmObJjfYDuLCJN8",
  manager: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMip0GgZsLGC9Gq380b-pUfbwhhIBKrupHeDKGbR7FXhNhFafNS6hX7slUISxNzUcrQEHI9qhN6rdSWRgvKGW1Fnyd_iF5Ez-XgRND3dgi4WXAsWznqgYloVE_vdEIEjqFU4vAYbDZ9k2T4QWgH2LU8_xZd5H3XK3MqUX52rIUiqZDwPvjK4SyfbQ5mM0AiDbqUlDhWC-Y2KWHUgiX4zDthfR-iobSHE9pNfuNwHg8QMQnc8Z_bkpb3MbP5MvGQSEcGljrdcAo1pk"
};

export const INITIAL_MEALS: MealItem[] = [
  {
    id: "meal-1",
    name: "Harvest Salmon Bowl",
    price: 12.50,
    description: "Atlantic salmon, quinoa, roasted sweet potato, kale, and lemon-tahini dressing.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCh3iA2ndzU8USgB0CRG3Bo_hGCO-2yy3go5KKldIn7Pkd050SCBEt13ucQkqQwIp7Qgf_0VrgE50edmqhH-RXGV1hF9ee0C1L-C6yMmqqNZsAOFnhoKCtZv4KFfhQvT6mN-4TvgTzgD_IT5YcVYWEt2NdflMQ3xUdE0WNB-LrN7g4gR-FytnbZTApX5ToDyguDyrQhuAQz7ntEKohbH9oUGslSd3pwX9aAtoe3uJttZZLuH-WGGgvzqwGJE59nn-sUg6es_74W_Wo",
    category: "Healthy Bowls",
    status: "Available",
    tag: "Popular",
    queueStatus: "Short Queue!",
    queueInfo: "Est. wait: < 3 mins",
    queueIcon: "bolt"
  },
  {
    id: "meal-2",
    name: "Artisan Pepperoni",
    price: 9.90,
    description: "Sourdough crust, premium pepperoni, San Marzano tomato sauce, and aged mozzarella.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoK_FhUEgF8X8ndxotml21kUAmdmzMCe8hEKfu5S0yOEkJsUYOobUWzSJCLFY1M6LxqJxwSZgX1YrOXE9D8nPlmolLuV4Is4wR6erMfF3bd9ZoL6a9RabhISEQ5o4EGcTBHhVNTtuBYOmquF0tnqlPQ_PLBemfZ1QV66NpB67HQLEK0M5ylh2DtGelQtpb5OZCgQ8eUhFYLUpGNv-TPFDZKSEJDEWY1bUSgUnhlYsMYD6kEAYy1ZaYG36-xtt1oOuxoTFmDmED08I",
    category: "Quick Bites",
    status: "Out of Stock",
    tag: null,
    queueStatus: "Unavailable",
    queueInfo: "Next Available: Tomorrow, 11:30 AM",
    queueIcon: "timer",
    nextAvailable: "Tomorrow, 11:30 AM"
  },
  {
    id: "meal-3",
    name: "Classic Greek Bowl",
    price: 10.20,
    description: "Fresh cucumbers, cherry tomatoes, olives, feta, and extra virgin olive oil drizzle.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYgTDIlqglGmzLiU5eGDEIXfODOjPNSyiuX1aOtmdvROtLX0by9x92-gH_9BCqkxCLRPrNV9dhQWVjnopGZWYkHo9snsiXFIsDGk67y940aZ0hKAi92g5B_5JJEVlEWdFXr5kzPkUvNIUC_nZ3fcNWTEb7nouNiuIolQ3WHwzqx-givyb15_gHc-i0Y2XBgKFcoNJNuvBbCrDeepZINYWC2-uJQ_n5ynd6TKToLq9B-t4mKvOYa4qK9vl7dvXshZausRmLo6jJSnI",
    category: "Healthy Bowls",
    status: "Available",
    tag: "New Item",
    queueStatus: "Fast Moving",
    queueInfo: "Stock levels: Medium (42 left)",
    queueIcon: "timer"
  },
  {
    id: "meal-4",
    name: "Tonkotsu Ramen",
    price: 14.00,
    description: "12-hour pork bone broth, chashu pork, marinated egg, and fresh handmade noodles.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAR-WVqN_sOE5a-H0-5BaKQbU6tFQsJQRekdnX9cPaM--UHaIpMvVdikeKX4qrHtNAg1Oq3wgAtTRJ6vyvDa0mfx5D_xxTLf1UGNTRIXuz0ABZ1CUgfttWQ-ts0JysYl9ZIHq6k29uWVA5DpPJTErvsU2hwEif8I5M4TW4KpHaXG1Bb5e663fiYio5OanYJ9UxNOnR6S-C9WYTUJcF4uSydbBQCvMERzt0MLqdMx9lmBYeD_dhB27ACiHnf6mMiWVBJQIYlR3JBC04",
    category: "Main Course",
    status: "Available",
    tag: null,
    queueStatus: "Busy Station",
    queueInfo: "Est. wait: 12-15 mins",
    queueIcon: "warning"
  },
  {
    id: "meal-5",
    name: "Matcha Latte",
    price: 4.50,
    description: "Ceremonial grade organic Japanese matcha with silky steam-drawn oat milk.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCh3iA2ndzU8USgB0CRG3Bo_hGCO-2yy3go5KKldIn7Pkd050SCBEt13ucQkqQwIp7Qgf_0VrgE50edmqhH-RXGV1hF9ee0C1L-C6yMmqqNZsAOFnhoKCtZv4KFfhQvT6mN-4TvgTzgD_IT5YcVYWEt2NdflMQ3xUdE0WNB-LrN7g4gR-FytnbZTApX5ToDyguDyrQhuAQz7ntEKohbH9oUGslSd3pwX9aAtoe3uJttZZLuH-WGGgvzqwGJE59nn-sUg6es_74W_Wo", // Reuse for drink
    category: "Beverages",
    status: "Available",
    tag: "Popular",
    queueStatus: "Short Queue!",
    queueInfo: "Est. wait: < 2 mins",
    queueIcon: "bolt"
  }
];

export const INITIAL_COMMUNITY_FEED: CommunityPost[] = [
  {
    id: "feed-1",
    author: "Alex River",
    avatar: AVATARS.alex,
    comment: "Line is moving super fast today! Just got my pasta in 5 mins.",
    timeAgo: "2 mins ago",
    status: "Free",
    statusTag: "Fast Moving"
  },
  {
    id: "feed-2",
    author: "Sarah J.",
    avatar: AVATARS.sarahJ,
    comment: "Burger counter is a bit crowded. Might want to wait until 1:30 PM.",
    timeAgo: "15 mins ago",
    status: "Crowded",
    statusTag: "Avoid Now"
  },
  {
    id: "feed-3",
    author: "Mark Chen",
    avatar: AVATARS.mark,
    comment: "Salad bar is empty. Perfect time to go!",
    timeAgo: "22 mins ago",
    status: "Free",
    statusTag: "No Queue"
  }
];

export const INITIAL_REPORTS: QueueReport[] = [
  {
    id: "report-1",
    author: "Sarah K.",
    avatar: AVATARS.sarahK,
    comment: "Line is moving fast though!",
    timeAgo: "2m ago",
    status: "Moderate",
    peopleCount: 15
  },
  {
    id: "report-2",
    author: "James L.",
    avatar: AVATARS.james,
    comment: "No waiting at the counters.",
    timeAgo: "15m ago",
    status: "Free",
    peopleCount: 2
  }
];

export const DENSITY_MAIN_HALL: QueueDensityData[] = [
  { hour: "08:00", density: 30 },
  { hour: "10:00", density: 45 },
  { hour: "12:00", density: 90 },
  { hour: "14:00", density: 85 },
  { hour: "16:00", density: 40 },
  { hour: "18:00", density: 50 },
  { hour: "20:00", density: 25 }
];

export const DENSITY_CAFE_WING: QueueDensityData[] = [
  { hour: "08:00", density: 15 },
  { hour: "10:00", density: 60 },
  { hour: "12:00", density: 70 },
  { hour: "14:00", density: 30 },
  { hour: "16:00", density: 65 },
  { hour: "18:00", density: 20 },
  { hour: "20:00", density: 40 }
];

export const ANALYTICS_BG = "https://lh3.googleusercontent.com/aida-public/AB6AXuBmk3Lhkloul0amtno_XaowO3JyHbVxiOtVyyPT2wJ-OfsPak4WGJSPqyDJ-uEgK8xjDTkBQegA9hOY_Mij90oshRsU7bArEcqqi-_fIOOdSR3h1NXYHYRra-N-0oGwvwjmYs9y2qgkRJcecAyxkfA31-wytjMPGDhNPVQ-yIPwGdZahTrbNBnOeLFlITi6V-o50INUwD364JBqZI6oDrMwUF6dH5vYZMLfIMiLkuRCKYcm5AuCCq-zrTORLsqUNP_o6EKwmgMDyEc";
